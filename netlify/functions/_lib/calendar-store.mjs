import { APARTMENT_IDS, APARTMENT_ID_SET, BOOKING_YEAR } from "./constants.mjs";
import { getJson, setJson } from "./storage.mjs";

const CALENDAR_STORE = "apartmani-katic-calendar";

export async function readCalendar() {
  const entries = await Promise.all(
    APARTMENT_IDS.map(async (apartmentId) => [apartmentId, await getJson(CALENDAR_STORE, apartmentId)])
  );

  const apartments = {};
  let updatedAt = null;

  entries.forEach(([apartmentId, entry]) => {
    apartments[apartmentId] = entry?.days && typeof entry.days === "object" ? entry.days : {};
    if (entry?.updatedAt && (!updatedAt || entry.updatedAt > updatedAt)) {
      updatedAt = entry.updatedAt;
    }
  });

  return { year: BOOKING_YEAR, apartments, updatedAt };
}

export async function mergeApartmentDays(apartmentId, days) {
  const current = await getJson(CALENDAR_STORE, apartmentId);
  const updatedAt = new Date().toISOString();
  const entry = {
    year: BOOKING_YEAR,
    days: { ...(current?.days || {}), ...days },
    updatedAt
  };

  await setJson(CALENDAR_STORE, apartmentId, entry);
  return updatedAt;
}

export function validateCalendarUpdate(apartmentId, days) {
  if (!APARTMENT_ID_SET.has(apartmentId)) return false;
  if (!days || typeof days !== "object" || Array.isArray(days)) return false;

  const entries = Object.entries(days);
  if (entries.length === 0 || entries.length > 366) return false;

  return entries.every(([date, dayData]) => {
    if (!/^2026-(0[1-9]|1[0-2])-([0-2][0-9]|3[0-1])$/.test(date)) return false;
    const parsed = new Date(`${date}T12:00:00Z`);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return false;
    if (!dayData || typeof dayData !== "object" || Array.isArray(dayData)) return false;

    const price = Number(dayData.price);
    return Number.isInteger(price)
      && price >= 1
      && price <= 10000
      && typeof dayData.occupied === "boolean";
  });
}
