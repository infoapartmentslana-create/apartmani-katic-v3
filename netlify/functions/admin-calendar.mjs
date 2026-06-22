import { requireAdminSession } from "./_lib/auth.mjs";
import { mergeApartmentDays, validateCalendarUpdate } from "./_lib/calendar-store.mjs";
import { errorResponse, HttpError, json, readJson, requireMethod, requireSameOrigin } from "./_lib/http.mjs";

export default async (request) => {
  try {
    requireMethod(request, "PUT");
    requireSameOrigin(request);
    requireAdminSession(request);

    const body = await readJson(request);
    const apartmentId = String(body.apartmentId || "");
    if (!validateCalendarUpdate(apartmentId, body.days)) {
      throw new HttpError(400, "Podaci kalendara nisu ispravni.");
    }

    const updatedAt = await mergeApartmentDays(apartmentId, body.days);
    return json({ ok: true, updatedAt });
  } catch (error) {
    return errorResponse(error);
  }
};

export const config = {
  path: "/api/admin/calendar"
};
