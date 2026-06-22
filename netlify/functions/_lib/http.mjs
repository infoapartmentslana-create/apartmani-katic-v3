import { MAX_BODY_BYTES } from "./constants.mjs";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "application/json; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      ...extraHeaders
    }
  });
}

export async function readJson(request, maxBytes = MAX_BODY_BYTES) {
  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxBytes) {
    throw new HttpError(413, "Zahtjev je prevelik.");
  }

  const raw = await request.text();
  if (new TextEncoder().encode(raw).byteLength > maxBytes) {
    throw new HttpError(413, "Zahtjev je prevelik.");
  }

  try {
    return raw ? JSON.parse(raw) : {};
  } catch {
    throw new HttpError(400, "Podaci zahtjeva nisu ispravni.");
  }
}

export function requireMethod(request, method) {
  if (request.method !== method) {
    throw new HttpError(405, "Metoda nije dopuštena.");
  }
}

export function requireSameOrigin(request) {
  const origin = request.headers.get("origin");
  if (!origin) return;

  let expectedOrigin;
  try {
    expectedOrigin = new URL(request.url).origin;
  } catch {
    throw new HttpError(403, "Zahtjev nije dopušten.");
  }

  if (origin !== expectedOrigin) {
    throw new HttpError(403, "Zahtjev nije dopušten.");
  }
}

export function errorResponse(error) {
  if (error instanceof HttpError) {
    return json({ error: error.message }, error.status);
  }

  console.error("Netlify function error", error);
  return json({ error: "Dogodila se pogreška na serveru." }, 500);
}
