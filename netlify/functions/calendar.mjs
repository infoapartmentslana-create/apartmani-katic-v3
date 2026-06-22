import { readCalendar } from "./_lib/calendar-store.mjs";
import { errorResponse, json, requireMethod } from "./_lib/http.mjs";

export default async (request) => {
  try {
    requireMethod(request, "GET");
    return json(await readCalendar());
  } catch (error) {
    return errorResponse(error);
  }
};

export const config = {
  path: "/api/calendar"
};
