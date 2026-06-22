import { createSessionToken, credentialsAreValid, sessionCookie } from "./_lib/auth.mjs";
import { errorResponse, HttpError, json, readJson, requireMethod, requireSameOrigin } from "./_lib/http.mjs";
import {
  clearLoginFailures,
  loginIsBlocked,
  recordLoginFailure,
  requestIp
} from "./_lib/login-limit.mjs";

export default async (request, context) => {
  try {
    requireMethod(request, "POST");
    requireSameOrigin(request);

    const ip = requestIp(request, context);
    if (await loginIsBlocked(ip)) {
      throw new HttpError(429, "Previše pokušaja prijave. Pokušaj ponovno za 15 minuta.");
    }

    const body = await readJson(request, 16 * 1024);
    const username = String(body.username || "");
    const password = String(body.password || "");

    if (!credentialsAreValid(username, password)) {
      await recordLoginFailure(ip);
      throw new HttpError(401, "Pogrešno korisničko ime ili lozinka.");
    }

    await clearLoginFailures(ip);
    const token = createSessionToken();
    return json(
      { username: String(process.env.ADMIN_USERNAME || "") },
      200,
      { "Set-Cookie": sessionCookie(token, request) }
    );
  } catch (error) {
    return errorResponse(error);
  }
};

export const config = {
  path: "/api/admin/login"
};
