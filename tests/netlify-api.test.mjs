import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { mkdtemp, rm } from "node:fs/promises";
import path from "node:path";
import os from "node:os";

let storeDirectory;
let calendar;
let login;
let session;
let logout;
let updateCalendar;

const origin = "http://localhost:8888";

before(async () => {
  storeDirectory = await mkdtemp(path.join(os.tmpdir(), "katic-netlify-test-"));
  process.env.KATIC_STORAGE_MODE = "file";
  process.env.KATIC_FILE_STORE_DIR = storeDirectory;
  process.env.ADMIN_USERNAME = "test-admin";
  process.env.ADMIN_PASSWORD = "test-password-that-is-long";
  process.env.SESSION_SECRET = "test-session-secret-with-more-than-thirty-two-characters";

  ({ default: calendar } = await import("../netlify/functions/calendar.mjs"));
  ({ default: login } = await import("../netlify/functions/admin-login.mjs"));
  ({ default: session } = await import("../netlify/functions/admin-session.mjs"));
  ({ default: logout } = await import("../netlify/functions/admin-logout.mjs"));
  ({ default: updateCalendar } = await import("../netlify/functions/admin-calendar.mjs"));
});

after(async () => {
  await rm(storeDirectory, { recursive: true, force: true });
});

test("javni kalendar počinje s praznim prilagodbama", async () => {
  const response = await calendar(new Request(`${origin}/api/calendar`));
  const body = await response.json();

  assert.equal(response.status, 200);
  assert.equal(body.year, 2026);
  assert.deepEqual(body.apartments, { "apt-1": {}, "apt-2": {}, "apt-3": {} });
});

test("administratorsko spremanje traži prijavu", async () => {
  const response = await updateCalendar(new Request(`${origin}/api/admin/calendar`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify({
      apartmentId: "apt-1",
      days: { "2026-07-10": { price: 95, occupied: true } }
    })
  }));

  assert.equal(response.status, 401);
});

test("prijava, spremanje i odjava rade kroz potpisani cookie", async () => {
  const loginResponse = await login(new Request(`${origin}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify({ username: "test-admin", password: "test-password-that-is-long" })
  }), { ip: "127.0.0.1" });

  assert.equal(loginResponse.status, 200);
  const setCookie = loginResponse.headers.get("set-cookie");
  assert.match(setCookie, /katic_admin_session=/);
  assert.match(setCookie, /HttpOnly/);
  const cookie = setCookie.split(";")[0];

  const sessionResponse = await session(new Request(`${origin}/api/admin/session`, {
    headers: { Cookie: cookie }
  }));
  assert.equal(sessionResponse.status, 200);

  const saveResponse = await updateCalendar(new Request(`${origin}/api/admin/calendar`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Cookie: cookie,
      Origin: origin
    },
    body: JSON.stringify({
      apartmentId: "apt-2",
      days: { "2026-08-12": { price: 110, occupied: true } }
    })
  }));
  assert.equal(saveResponse.status, 200);

  const calendarResponse = await calendar(new Request(`${origin}/api/calendar`));
  const calendarBody = await calendarResponse.json();
  assert.deepEqual(calendarBody.apartments["apt-2"]["2026-08-12"], {
    price: 110,
    occupied: true
  });

  const logoutResponse = await logout(new Request(`${origin}/api/admin/logout`, {
    method: "POST",
    headers: { Cookie: cookie, Origin: origin },
    body: "{}"
  }));
  assert.equal(logoutResponse.status, 200);
  assert.match(logoutResponse.headers.get("set-cookie"), /Max-Age=0/);
});

test("pogrešni i neispravni podaci se odbijaju", async () => {
  const wrongLogin = await login(new Request(`${origin}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify({ username: "test-admin", password: "pogrešno" })
  }), { ip: "127.0.0.2" });
  assert.equal(wrongLogin.status, 401);

  const crossOrigin = await login(new Request(`${origin}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: "https://example.com" },
    body: JSON.stringify({ username: "test-admin", password: "test-password-that-is-long" })
  }), { ip: "127.0.0.3" });
  assert.equal(crossOrigin.status, 403);
});
