import { createHash } from "node:crypto";
import { LOGIN_WINDOW_MS, MAX_LOGIN_ATTEMPTS } from "./constants.mjs";
import { deleteJson, getJson, setJson } from "./storage.mjs";

const SECURITY_STORE = "apartmani-katic-security";

function keyForIp(ip) {
  return `login-${createHash("sha256").update(ip || "unknown").digest("hex")}`;
}

export function requestIp(request, context) {
  return context?.ip
    || request.headers.get("x-nf-client-connection-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "unknown";
}

export async function loginIsBlocked(ip) {
  const key = keyForIp(ip);
  const entry = await getJson(SECURITY_STORE, key);
  if (!entry) return false;

  if (Date.now() - Number(entry.startedAt) > LOGIN_WINDOW_MS) {
    await deleteJson(SECURITY_STORE, key);
    return false;
  }

  return Number(entry.count) >= MAX_LOGIN_ATTEMPTS;
}

export async function recordLoginFailure(ip) {
  const key = keyForIp(ip);
  const entry = await getJson(SECURITY_STORE, key);
  const now = Date.now();

  if (!entry || now - Number(entry.startedAt) > LOGIN_WINDOW_MS) {
    await setJson(SECURITY_STORE, key, { count: 1, startedAt: now });
    return;
  }

  await setJson(SECURITY_STORE, key, {
    count: Number(entry.count || 0) + 1,
    startedAt: Number(entry.startedAt)
  });
}

export async function clearLoginFailures(ip) {
  await deleteJson(SECURITY_STORE, keyForIp(ip));
}
