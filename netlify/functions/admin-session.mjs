import { requireAdminSession } from "./_lib/auth.mjs";
import { errorResponse, json, requireMethod } from "./_lib/http.mjs";

export default async (request) => {
  try {
    requireMethod(request, "GET");
    const session = requireAdminSession(request);
    return json(session);
  } catch (error) {
    return errorResponse(error);
  }
};

export const config = {
  path: "/api/admin/session"
};
