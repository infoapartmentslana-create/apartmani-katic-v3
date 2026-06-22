import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { SESSION_COOKIE, SESSION_TTL_SECONDS } from "./constants.mjs";
import { HttpError } from "./http.mjs";

function adminConfig() {
  const username = String(process.env.ADMIN_USERNAME || "").trim();
  const password = String(process.env.ADMIN_PASSWORD || "");
  const sessionSecret = String(process.env.SESSION_SECRET || "");

  if (!username || !password || sessionSecret.length < 32) {
    throw new HttpError(503, "Administracija još nije konfigurirana.");
  }

  return { username, password, sessionSecret };
}

export function credentialsAreValid(username, password) {
  const config = adminConfig();
  return safeEqual(String(username), config.username) && safeEqual(String(password), config.password);
}

export function createSessionToken() {
  const config = adminConfig();
  const now = Math.floor(Date.now() / 1000);
  const payload = Buffer.from(JSON.stringify({
    sub: config.username,
    iat: now,
    exp: now + SESSION_TTL_SECONDS
  })).toString("base64url");
  const signature = sign(payload, config.sessionSecret);
  return `${payload}.${signature}`;
}

export function requireAdminSession(request) {
  const token = getCookie(request, SESSION_COOKIE);
  const config = adminConfig();
  if (!token) throw new HttpError(401, "Prijava je istekla.");

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) throw new HttpError(401, "Prijava je istekla.");

  const expected = sign(payload, config.sessionSecret);
  if (!safeEqual(signature, expected)) throw new HttpError(401, "Prijava je istekla.");

  let session;
  try {
    session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    throw new HttpError(401, "Prijava je istekla.");
  }

  const now = Math.floor(Date.now() / 1000);
  if (session.sub !== config.username || !Number.isInteger(session.exp) || session.exp <= now) {
    throw new HttpError(401, "Prijava je istekla.");
  }

  return { username: config.username };
}

export function sessionCookie(token, request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=${token}; HttpOnly; SameSite=Strict; Path=/; Max-Age=${SESSION_TTL_SECONDS}${secure}`;
}

export function clearSessionCookie(request) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${SESSION_COOKIE}=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0${secure}`;
}

function getCookie(request, name) {
  const items = String(request.headers.get("cookie") || "").split(";");
  for (const item of items) {
    const [key, ...value] = item.trim().split("=");
    if (key === name) return value.join("=");
  }
  return null;
}

function sign(payload, secret) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function safeEqual(leftValue, rightValue) {
  const left = createHash("sha256").update(leftValue).digest();
  const right = createHash("sha256").update(rightValue).digest();
  return timingSafeEqual(left, right);
}
