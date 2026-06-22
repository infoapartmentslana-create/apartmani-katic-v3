const BOOKING_YEAR = 2026;
const MIN_PRICE = 70;

const monthNames = [
  "Siječanj",
  "Veljača",
  "Ožujak",
  "Travanj",
  "Svibanj",
  "Lipanj",
  "Srpanj",
  "Kolovoz",
  "Rujan",
  "Listopad",
  "Studeni",
  "Prosinac"
];

const state = {
  apartmentId: "apt-1",
  month: getInitialMonth(),
  calendar: {},
  pending: {}
};

const elements = {
  loginView: document.querySelector("[data-login-view]"),
  loginForm: document.querySelector("[data-login-form]"),
  loginError: document.querySelector("[data-login-error]"),
  dashboard: document.querySelector("[data-dashboard]"),
  logout: document.querySelector("[data-logout]"),
  apartmentButtons: document.querySelectorAll("[data-apartment]"),
  prevMonth: document.querySelector("[data-admin-prev]"),
  nextMonth: document.querySelector("[data-admin-next]"),
  monthTitle: document.querySelector("[data-admin-month]"),
  calendarGrid: document.querySelector("[data-admin-calendar]"),
  save: document.querySelector("[data-save]"),
  status: document.querySelector("[data-admin-status]"),
  dirtyIndicator: document.querySelector("[data-dirty-indicator]")
};

init();

async function init() {
  bindEvents();

  try {
    await api("/api/admin/session");
    await openDashboard();
  } catch {
    showLogin();
  }
}

function bindEvents() {
  elements.loginForm.addEventListener("submit", handleLogin);
  elements.logout.addEventListener("click", handleLogout);

  elements.apartmentButtons.forEach((button) => {
    button.addEventListener("click", () => {
      state.apartmentId = button.dataset.apartment;
      elements.apartmentButtons.forEach((item) => {
        item.classList.toggle("is-active", item === button);
        item.setAttribute("aria-selected", String(item === button));
      });
      renderCalendar();
    });
  });

  elements.prevMonth.addEventListener("click", () => {
    state.month = Math.max(0, state.month - 1);
    renderCalendar();
  });

  elements.nextMonth.addEventListener("click", () => {
    state.month = Math.min(11, state.month + 1);
    renderCalendar();
  });

  elements.save.addEventListener("click", saveChanges);
}

async function handleLogin(event) {
  event.preventDefault();
  elements.loginError.textContent = "";

  const formData = new FormData(elements.loginForm);
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");

  if (!username || !password) {
    elements.loginError.textContent = "Korisničko ime i lozinka su obavezni.";
    return;
  }

  const submitButton = elements.loginForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;

  try {
    await api("/api/admin/login", {
      method: "POST",
      body: JSON.stringify({ username, password })
    });
    elements.loginForm.reset();
    await openDashboard();
  } catch (error) {
    elements.loginError.textContent = error.message;
  } finally {
    submitButton.disabled = false;
  }
}

async function handleLogout() {
  try {
    await api("/api/admin/logout", { method: "POST", body: "{}" });
  } finally {
    state.pending = {};
    showLogin();
  }
}

async function openDashboard() {
  elements.loginView.classList.add("is-hidden");
  elements.dashboard.classList.remove("is-hidden");
  await loadCalendar();
  renderCalendar();
}

function showLogin() {
  elements.dashboard.classList.add("is-hidden");
  elements.loginView.classList.remove("is-hidden");
}

async function loadCalendar() {
  const data = await api("/api/calendar");
  state.calendar = data.apartments || {};
}

function renderCalendar() {
  elements.monthTitle.textContent = `${monthNames[state.month]} ${BOOKING_YEAR}`;
  elements.prevMonth.disabled = state.month === 0;
  elements.nextMonth.disabled = state.month === 11;
  elements.calendarGrid.innerHTML = "";

  const firstDay = new Date(BOOKING_YEAR, state.month, 1);
  const daysInMonth = new Date(BOOKING_YEAR, state.month + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;

  for (let index = 0; index < startOffset; index += 1) {
    const empty = document.createElement("div");
    empty.className = "calendar-empty";
    elements.calendarGrid.append(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = toIsoDate(BOOKING_YEAR, state.month, day);
    const data = getDayData(state.apartmentId, iso);
    const tile = document.createElement("article");
    tile.className = "admin-day";
    tile.classList.toggle("is-occupied", data.occupied);
    tile.classList.toggle("is-changed", hasPendingDay(state.apartmentId, iso));

    const number = document.createElement("strong");
    number.className = "day-number";
    number.textContent = String(day);

    const priceLabel = document.createElement("label");
    priceLabel.className = "price-label";
    priceLabel.textContent = "Cijena (EUR)";

    const priceInput = document.createElement("input");
    priceInput.className = "day-price";
    priceInput.type = "number";
    priceInput.min = "1";
    priceInput.max = "10000";
    priceInput.step = "1";
    priceInput.value = String(data.price);
    priceInput.setAttribute("aria-label", `Cijena za ${formatDate(iso)}`);
    priceInput.addEventListener("change", () => {
      const price = Number(priceInput.value);
      if (!Number.isInteger(price) || price < 1 || price > 10000) {
        priceInput.setCustomValidity("Unesi cijenu od 1 do 10000 EUR.");
        priceInput.reportValidity();
        return;
      }
      priceInput.setCustomValidity("");
      setPendingDay(iso, { price, occupied: getDayData(state.apartmentId, iso).occupied });
    });
    priceLabel.append(priceInput);

    const occupiedLabel = document.createElement("label");
    occupiedLabel.className = "occupied-label";
    const occupiedInput = document.createElement("input");
    occupiedInput.type = "checkbox";
    occupiedInput.checked = data.occupied;
    occupiedInput.setAttribute("aria-label", `Zauzeto ${formatDate(iso)}`);
    occupiedInput.addEventListener("change", () => {
      setPendingDay(iso, {
        price: Number(priceInput.value) || getDefaultPrice(iso),
        occupied: occupiedInput.checked
      });
    });
    occupiedLabel.append(occupiedInput, document.createTextNode("Zauzeto"));

    tile.append(number, priceLabel, occupiedLabel);
    elements.calendarGrid.append(tile);
  }

  updateDirtyState();
}

function setPendingDay(iso, data) {
  state.pending[state.apartmentId] ||= {};
  state.pending[state.apartmentId][iso] = data;
  renderCalendar();
}

function hasPendingDay(apartmentId, iso) {
  return Boolean(state.pending[apartmentId]?.[iso]);
}

function getDayData(apartmentId, iso) {
  const pending = state.pending[apartmentId]?.[iso];
  if (pending) return pending;

  const stored = state.calendar[apartmentId]?.[iso];
  return {
    price: Number(stored?.price) || getDefaultPrice(iso),
    occupied: Boolean(stored?.occupied)
  };
}

async function saveChanges() {
  const changes = Object.entries(state.pending).filter(([, days]) => Object.keys(days).length > 0);
  if (changes.length === 0) return;

  elements.save.disabled = true;
  elements.status.textContent = "Spremanje promjena...";

  try {
    for (const [apartmentId, days] of changes) {
      await api("/api/admin/calendar", {
        method: "PUT",
        body: JSON.stringify({ apartmentId, days })
      });
    }

    state.pending = {};
    await loadCalendar();
    renderCalendar();
    elements.status.textContent = "Promjene su uspješno spremljene i vidljive na javnoj stranici.";
    window.alert("Promjene su uspješno spremljene.");
  } catch (error) {
    elements.status.textContent = error.message;
    if (error.status === 401) showLogin();
  } finally {
    updateDirtyState();
  }
}

function updateDirtyState() {
  const count = Object.values(state.pending).reduce((total, days) => total + Object.keys(days).length, 0);
  elements.save.disabled = count === 0;
  elements.dirtyIndicator.classList.toggle("is-dirty", count > 0);
  elements.dirtyIndicator.textContent = count > 0
    ? `${count} ${count === 1 ? "nespremljena promjena" : "nespremljenih promjena"}`
    : "Nema nespremljenih promjena";
}

function getDefaultPrice(iso) {
  const [, month, day] = iso.split("-").map(Number);

  if (month === 5) return 70;
  if (month === 6) return day <= 15 ? 75 : 80;
  if (month === 7) return 80;
  if (month === 8) return day >= 25 ? 85 : 90;
  if (month === 9) return day <= 15 ? 75 : 70;

  return MIN_PRICE;
}

function getInitialMonth() {
  const now = new Date();
  return now.getFullYear() === BOOKING_YEAR ? now.getMonth() : 0;
}

function toIsoDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function formatDate(iso) {
  const [year, month, day] = iso.split("-");
  return `${day}.${month}.${year}.`;
}

async function api(url, options = {}) {
  const headers = { Accept: "application/json", ...(options.headers || {}) };
  if (options.body) headers["Content-Type"] = "application/json";

  let response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
      credentials: "same-origin",
      cache: "no-store"
    });
  } catch {
    const isLocal = location.hostname === "localhost" || location.hostname === "127.0.0.1";
    const message = isLocal
      ? "Administracija nije dostupna. Pokreni 'npm start' i otvori http://127.0.0.1:5500/admin.html."
      : "Administracija trenutačno nije dostupna. Provjeri internetsku vezu i pokušaj ponovno.";
    const error = new Error(message);
    error.status = 0;
    throw error;
  }

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Zahtjev nije uspio.");
    error.status = response.status;
    throw error;
  }
  return data;
}
