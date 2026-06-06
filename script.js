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

const coralPhotos = [
  "photos/apartmani-web/coral/8159D1B0-5C84-4DAF-9D69-7463F8DA547C.jpg",
  "photos/apartmani-web/coral/IMG_4596.jpg",
  "photos/apartmani-web/coral/IMG_4612.jpg",
  "photos/apartmani-web/coral/IMG_4613.jpg",
  "photos/apartmani-web/coral/IMG_4608.jpg",
  "photos/apartmani-web/coral/IMG_4611.jpg",
  "photos/apartmani-web/coral/IMG_4610.jpg",
  "photos/apartmani-web/coral/IMG_4609.jpg",
  "photos/apartmani-web/coral/IMG_4604.jpg",
  "photos/apartmani-web/coral/IMG_4602.jpg",
  "photos/apartmani-web/coral/IMG_4603.jpg",
  "photos/apartmani-web/coral/IMG_4605.jpg",
  "photos/apartmani-web/coral/IMG_4606.jpg",
  "photos/apartmani-web/coral/IMG_4607.jpg",
  "photos/apartmani-web/coral/IMG_4601.jpg"
];

const pearlPhotos = [
  "photos/apartmani-web/pearl/IMG_4593.jpg",
  "photos/apartmani-web/pearl/IMG_4594.jpg",
  "photos/apartmani-web/pearl/IMG_4595.jpg",
  "photos/apartmani-web/pearl/IMG_4589.jpg",
  "photos/apartmani-web/pearl/IMG_4590.jpg",
  "photos/apartmani-web/pearl/IMG_4591.jpg",
  "photos/apartmani-web/pearl/IMG_4592.jpg",
  "photos/apartmani-web/pearl/IMG_4584.jpg",
  "photos/apartmani-web/pearl/IMG_4585.jpg",
  "photos/apartmani-web/pearl/IMG_4586.jpg",
  "photos/apartmani-web/pearl/IMG_4587.jpg",
  "photos/apartmani-web/pearl/IMG_4588.jpg",
  "photos/apartmani-web/pearl/IMG_4583.jpg",
  "photos/apartmani-web/pearl/IMG_4582.jpg"
];

const seaPhotos = [
  "photos/apartmani-web/sea/1.jpg",
  "photos/apartmani-web/sea/4.jpg",
  "photos/apartmani-web/sea/2.jpg",
  "photos/apartmani-web/sea/3.jpg",
  "photos/apartmani-web/pearl/IMG_4593.jpg",
  "photos/apartmani-web/pearl/IMG_4584.jpg",
  "photos/apartmani-web/coral/8159D1B0-5C84-4DAF-9D69-7463F8DA547C.jpg",
  "photos/apartmani-web/coral/IMG_4602.jpg",
  "photos/apartmani-web/okolica/IMG_1509.jpg",
  "photos/apartmani-web/okolica/IMG_3703.jpg",
  "photos/apartmani-web/okolica/116c75e2-2ebb-449c-b381-b6fed0ae2f91.jpg"
];

const surroundingPhotos = [
  "photos/apartmani-web/okolica/IMG_1509.jpg",
  "photos/apartmani-web/okolica/IMG_3703.jpg",
  "photos/apartmani-web/okolica/IMG_1508.jpg",
  "photos/apartmani-web/okolica/IMG_1521.jpg",
  "photos/apartmani-web/okolica/Lena_Christoph032.jpg",
  "photos/apartmani-web/okolica/Lena_Christoph020.jpg",
  "photos/apartmani-web/okolica/116c75e2-2ebb-449c-b381-b6fed0ae2f91.jpg",
  "photos/apartmani-web/okolica/4070e254-e893-4604-af25-b4361857a604.jpg",
  "photos/apartmani-web/okolica/9ac27bc1-1126-4774-b443-4e87f5750e83.jpg",
  "photos/apartmani-web/okolica/IMG_2741.jpg",
  "photos/apartmani-web/okolica/IMG_2812.jpg",
  "photos/apartmani-web/okolica/IMG_2865.jpg",
  "photos/apartmani-web/okolica/IMG_2948.jpg",
  "photos/apartmani-web/okolica/IMG_3250.jpg",
  "photos/apartmani-web/okolica/IMG_3319.jpg",
  "photos/apartmani-web/okolica/IMG_3690.jpg",
  "photos/apartmani-web/okolica/IMG_3700.jpg",
  "photos/apartmani-web/okolica/IMG_3711.jpg",
  "photos/apartmani-web/okolica/IMG_7062.jpg",
  "photos/apartmani-web/okolica/IMG_9721.jpg"
];

const apartments = [
  {
    id: "apt-1",
    name: "Coral",
    floor: "1. kat, jedan od dva apartmana jedan do drugog",
    image: "photos/apartmani-web/coral/IMG_4608.jpg",
    gallery: coralPhotos,
    lead: "Svijetao apartman od 40 m2 na prvom katu, savršen za opušten boravak para ili obitelji do četiri osobe.",
    rooms: [
      "Dnevni boravak s kaučem na razvlačenje",
      "Spavaća soba s jednim bračnim krevetom",
      "Kuhinja i blagovaonski dio",
      "Kupaonica s tušem",
      "Privatni balkon",
      "Privatno parkirno mjesto"
    ],
    amenities: [
      "WiFi",
      "Klima uređaj",
      "Hladnjak",
      "Mikrovalna pećnica",
      "Kuhalo za vodu",
      "Osnovno posuđe i pribor",
      "TV",
      "Ručnici",
      "Posteljina",
      "Sušilo za kosu"
    ],
    rules: [
      "Check-in: od 15:00 do 20:00 sati (ili po dogovoru)",
      "Check-out: do 10:00 sati",
      "Kućni ljubimci nisu dozvoljeni",
      "Zabave i glasna okupljanja nisu dozvoljeni",
      "Pušenje u apartmanu nije dozvoljeno",
      "Minimalna cijena noćenja je 70 EUR"
    ]
  },
  {
    id: "apt-2",
    name: "Pearl",
    floor: "1. kat, drugi apartman pored apartmana Coral",
    image: "photos/apartmani-web/pearl/IMG_4595.jpg",
    gallery: pearlPhotos,
    lead: "Udoban i moderno uređen apartman s toplom atmosferom, idealan za miran obiteljski odmor blizu mora.",
    rooms: [
      "Dnevni boravak s kaučem na razvlačenje",
      "Spavaća soba s bračnim krevetom",
      "Opremljena kuhinja",
      "Kupaonica",
      "Privatni balkon",
      "Privatno parkirno mjesto"
    ],
    amenities: [
      "WiFi",
      "Klima uređaj",
      "Hladnjak",
      "Mikrovalna pećnica",
      "Kuhalo za vodu",
      "Osnovno posuđe i pribor",
      "TV",
      "Ručnici",
      "Posteljina",
      "Sušilo za kosu"
    ],
    rules: [
      "Check-in: od 15:00 do 20:00 sati (ili po dogovoru)",
      "Check-out: do 10:00 sati",
      "Kućni ljubimci nisu dozvoljeni",
      "Poštivanje kućnog reda nakon 22:00",
      "Pušenje u apartmanu nije dozvoljeno",
      "Minimalna cijena noćenja je 70 EUR"
    ]
  },
  {
    id: "apt-3",
    name: "Sea",
    floor: "2. kat",
    image: "photos/apartmani-web/sea/1.jpg",
    gallery: seaPhotos,
    lead: "Prostran apartman s mediteranskim ugođajem i ugodnim balkonom za lagane ljetne večeri uz obalu.",
    rooms: [
      "Dnevni boravak s kaučem na razvlačenje",
      "Spavaća soba s bračnim krevetom",
      "Kuhinja s blagovaonicom",
      "Kupaonica",
      "Privatni balkon",
      "Privatno parkirno mjesto"
    ],
    amenities: [
      "WiFi",
      "Klima uređaj",
      "Hladnjak",
      "Mikrovalna pećnica",
      "Kuhalo za vodu",
      "Osnovno posuđe i pribor",
      "TV",
      "Ručnici",
      "Posteljina",
      "Sušilo za kosu"
    ],
    rules: [
      "Check-in: od 15:00 do 20:00 sati (ili po dogovoru)",
      "Check-out: do 10:00 sati",
      "Kućni ljubimci nisu dozvoljeni",
      "Zabave i glasna okupljanja nisu dozvoljeni",
      "Pušenje u apartmanu nije dozvoljeno",
      "Minimalna cijena noćenja je 70 EUR"
    ]
  }
];

let selectedApartment = apartments[0];
let visibleMonth = getInitialMonth();
let selectedStart = null;
let selectedEnd = null;
let editMode = false;
let editingDate = null;
let selectionError = "";

const elements = {
  header: document.querySelector("[data-header]"),
  navToggle: document.querySelector("[data-nav-toggle]"),
  siteNav: document.querySelector("[data-site-nav]"),
  detail: document.querySelector("#detalji"),
  detailTitle: document.querySelector("[data-detail-title]"),
  detailLead: document.querySelector("[data-detail-lead]"),
  detailImage: document.querySelector("[data-detail-image]"),
  detailFloor: document.querySelector("[data-detail-floor]"),
  roomList: document.querySelector("[data-room-list]"),
  amenityList: document.querySelector("[data-amenity-list]"),
  ruleList: document.querySelector("[data-rule-list]"),
  detailGallery: document.querySelector("[data-detail-gallery]"),
  calendarTitle: document.querySelector("[data-calendar-title]"),
  calendarGrid: document.querySelector("[data-calendar-grid]"),
  prevMonth: document.querySelector("[data-prev-month]"),
  nextMonth: document.querySelector("[data-next-month]"),
  bookingApartment: document.querySelector("[data-booking-apartment]"),
  selectionSummary: document.querySelector("[data-selection-summary]"),
  sendInquiry: document.querySelector("[data-send-inquiry]"),
  clearSelection: document.querySelector("[data-clear-selection]"),
  toggleEditor: document.querySelector("[data-toggle-editor]"),
  dayEditor: document.querySelector("[data-day-editor]"),
  editorDate: document.querySelector("[data-editor-date]"),
  editorPrice: document.querySelector("[data-editor-price]"),
  editorOccupied: document.querySelector("[data-editor-occupied]"),
  saveDay: document.querySelector("[data-save-day]"),
  contactForm: document.querySelector("[data-contact-form]"),
  formStatus: document.querySelector("[data-form-status]"),
  languageSwitcher: document.querySelector("[data-language-switcher]"),
  languageToggle: document.querySelector("[data-language-toggle]"),
  languageCurrent: document.querySelector("[data-language-current]")
};

init();

function init() {
  bindNavigation();
  bindLanguageSwitcher();
  bindApartmentCards();
  bindCalendar();
  bindContactForm();
  setupRevealAnimations();
  setApartment(apartments[0], false);
  renderCalendar();
}

function bindNavigation() {
  let hideTimer;

  const showHeaderTemporarily = () => {
    elements.header.classList.toggle("is-scrolled", window.scrollY > 20);
    window.clearTimeout(hideTimer);

    if (window.scrollY < 70 && !elements.siteNav.classList.contains("is-open")) {
      elements.header.classList.remove("is-visible");
      return;
    }

    elements.header.classList.add("is-visible");

    hideTimer = window.setTimeout(() => {
      if (!elements.siteNav.classList.contains("is-open")) {
        elements.header.classList.remove("is-visible");
      }
    }, 2000);
  };

  window.addEventListener("scroll", showHeaderTemporarily, { passive: true });
  window.addEventListener("hashchange", showHeaderTemporarily);
  window.addEventListener("resize", showHeaderTemporarily);
  showHeaderTemporarily();
  window.setTimeout(showHeaderTemporarily, 120);

  elements.navToggle.addEventListener("click", () => {
    const isOpen = elements.siteNav.classList.toggle("is-open");
    elements.navToggle.setAttribute("aria-expanded", String(isOpen));
    elements.header.classList.add("is-visible");
    if (!isOpen) {
      showHeaderTemporarily();
    }
  });

  elements.siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      elements.siteNav.classList.remove("is-open");
      elements.navToggle.setAttribute("aria-expanded", "false");
      showHeaderTemporarily();
    });
  });
}

function bindLanguageSwitcher() {
  if (!elements.languageSwitcher || !elements.languageToggle) return;

  const closeMenu = () => {
    elements.languageSwitcher.classList.remove("is-open");
    elements.languageToggle.setAttribute("aria-expanded", "false");
  };

  elements.languageToggle.addEventListener("click", () => {
    const isOpen = elements.languageSwitcher.classList.toggle("is-open");
    elements.languageToggle.setAttribute("aria-expanded", String(isOpen));
    elements.header.classList.add("is-visible");
  });

  elements.languageSwitcher.querySelectorAll("[data-language-option]").forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.languageOption;
      elements.languageCurrent.textContent = language.toUpperCase();
      document.documentElement.lang = language;
      elements.languageSwitcher.querySelectorAll("[data-language-option]").forEach((item) => {
        item.classList.toggle("is-active", item === button);
      });
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!elements.languageSwitcher.contains(event.target)) {
      closeMenu();
    }
  });
}

function bindApartmentCards() {
  document.querySelectorAll("[data-open-apartment]").forEach((button) => {
    button.addEventListener("click", () => {
      const apartment = apartments.find((item) => item.id === button.dataset.openApartment);
      if (!apartment) return;
      setApartment(apartment, true);
    });
  });

  document.querySelector("[data-close-detail]").addEventListener("click", () => {
    elements.detail.classList.add("is-hidden");
  });
}

function bindCalendar() {
  elements.prevMonth.addEventListener("click", () => {
    visibleMonth = Math.max(0, visibleMonth - 1);
    renderCalendar();
  });

  elements.nextMonth.addEventListener("click", () => {
    visibleMonth = Math.min(11, visibleMonth + 1);
    renderCalendar();
  });

  elements.clearSelection.addEventListener("click", () => {
    selectedStart = null;
    selectedEnd = null;
    selectionError = "";
    renderCalendar();
  });

  elements.toggleEditor.addEventListener("click", () => {
    editMode = !editMode;
    elements.toggleEditor.classList.toggle("is-active", editMode);
    elements.dayEditor.classList.toggle("is-hidden", !editMode);
    if (!editMode) {
      editingDate = null;
    }
    renderCalendar();
  });

  elements.saveDay.addEventListener("click", saveEditedDay);

  elements.sendInquiry.addEventListener("click", () => {
    if (!selectedStart || !selectedEnd) return;
    fillInquiryForm();
    document.querySelector("#kontakt").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bindContactForm() {
  elements.contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const isValid = validateForm();
    if (!isValid) {
      elements.formStatus.textContent = "";
      return;
    }
    elements.formStatus.textContent = "Upit je pripremljen. Za stvarno slanje kasnije treba povezati e-mail ili backend.";
  });

  elements.contactForm.querySelectorAll("[data-field]").forEach((field) => {
    field.addEventListener("input", () => validateSingleField(field));
    field.addEventListener("change", () => validateSingleField(field));
  });
}

function setApartment(apartment, shouldScroll) {
  selectedApartment = apartment;
  selectedStart = null;
  selectedEnd = null;
  editingDate = null;
  selectionError = "";

  elements.detailTitle.textContent = apartment.name;
  elements.detailLead.textContent = apartment.lead;
  elements.detailImage.src = apartment.image;
  elements.detailImage.alt = `${apartment.name} - fotografija apartmana`;
  elements.detailFloor.textContent = apartment.floor;
  elements.bookingApartment.textContent = apartment.name;

  renderList(elements.roomList, apartment.rooms);
  renderList(elements.amenityList, apartment.amenities);
  renderList(elements.ruleList, apartment.rules);
  renderGallery();
  renderCalendar();

  if (shouldScroll) {
    elements.detail.classList.remove("is-hidden");
    elements.detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function renderList(list, items) {
  list.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.append(li);
  });
}

function renderGallery() {
  elements.detailGallery.innerHTML = "";
  const gallery = selectedApartment.gallery || surroundingPhotos;
  gallery.forEach((src) => {
    const tile = document.createElement("div");
    tile.className = "gallery-tile";

    const image = document.createElement("img");
    image.src = src;
    image.alt = `Fotografija apartmana ${fileName(src)}`;
    image.loading = "lazy";
    image.decoding = "async";
    tile.append(image);

    elements.detailGallery.append(tile);
  });
}

function renderCalendar() {
  const monthLabel = `${monthNames[visibleMonth]} ${BOOKING_YEAR}`;
  elements.calendarTitle.textContent = monthLabel;
  elements.prevMonth.disabled = visibleMonth === 0;
  elements.nextMonth.disabled = visibleMonth === 11;
  elements.calendarGrid.innerHTML = "";

  const firstDay = new Date(BOOKING_YEAR, visibleMonth, 1);
  const daysInMonth = new Date(BOOKING_YEAR, visibleMonth + 1, 0).getDate();
  const startOffset = (firstDay.getDay() + 6) % 7;

  for (let index = 0; index < startOffset; index += 1) {
    const empty = document.createElement("div");
    empty.className = "calendar-empty";
    elements.calendarGrid.append(empty);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = toIsoDate(BOOKING_YEAR, visibleMonth, day);
    const data = getDayData(iso);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-cell";
    button.dataset.date = iso;
    button.innerHTML = `<strong>${day}</strong><span>${data.price} EUR</span>`;

    if (isToday(iso)) button.classList.add("is-today");
    if (data.occupied) button.classList.add("is-occupied");
    if (isPastDate(iso)) button.classList.add("is-past");
    if (isSelectedDate(iso)) button.classList.add("is-selected");
    if (isInsideRange(iso)) button.classList.add("is-range");
    if (editingDate === iso) button.classList.add("is-editing");

    if (!editMode && (data.occupied || isPastDate(iso))) {
      button.disabled = true;
    }

    button.addEventListener("click", () => {
      if (editMode) {
        openEditorForDate(iso);
      } else {
        selectBookingDate(iso);
      }
    });

    elements.calendarGrid.append(button);
  }

  renderSelectionSummary();
}

function selectBookingDate(iso) {
  selectionError = "";

  if (!selectedStart || selectedEnd) {
    selectedStart = iso;
    selectedEnd = null;
    renderCalendar();
    return;
  }

  if (dateToTime(iso) <= dateToTime(selectedStart)) {
    selectedStart = iso;
    selectedEnd = null;
    renderCalendar();
    return;
  }

  if (rangeHasUnavailableDate(selectedStart, iso)) {
    selectionError = "Odabrani raspon sadrži zauzet ili prošli dan. Odaberi drugi termin.";
    selectedStart = null;
    selectedEnd = null;
    renderCalendar();
    return;
  }

  selectedEnd = iso;
  renderCalendar();
}

function renderSelectionSummary() {
  elements.sendInquiry.disabled = !(selectedStart && selectedEnd);

  if (selectionError) {
    elements.selectionSummary.innerHTML = `<p class="error-text">${selectionError}</p>`;
    return;
  }

  if (!selectedStart) {
    elements.selectionSummary.innerHTML = "<p>Odaberi datum dolaska i datum odlaska na kalendaru.</p>";
    return;
  }

  if (!selectedEnd) {
    elements.selectionSummary.innerHTML = `
      <strong>${selectedApartment.name}</strong>
      <p>Dolazak: ${formatDate(selectedStart)}</p>
      <p>Sada odaberi datum odlaska.</p>
    `;
    return;
  }

  const nights = getNights(selectedStart, selectedEnd);
  const total = calculateTotal(selectedStart, selectedEnd);
  elements.selectionSummary.innerHTML = `
    <strong>${selectedApartment.name}</strong>
    <p>Dolazak: ${formatDate(selectedStart)}</p>
    <p>Odlazak: ${formatDate(selectedEnd)}</p>
    <p>${nights} ${nights === 1 ? "noć" : "noći"}</p>
    <p class="total">Procjena: ${total} EUR</p>
  `;
}

function openEditorForDate(iso) {
  editingDate = iso;
  const data = getDayData(iso);
  elements.editorDate.textContent = `${formatDate(iso)} - ${selectedApartment.name}`;
  elements.editorPrice.value = data.price;
  elements.editorOccupied.checked = data.occupied;
  renderCalendar();
}

function saveEditedDay() {
  if (!editingDate) {
    elements.editorDate.textContent = "Odaberi dan u kalendaru.";
    return;
  }

  const price = Math.max(MIN_PRICE, Number(elements.editorPrice.value) || MIN_PRICE);
  const occupied = elements.editorOccupied.checked;
  const calendarData = loadCalendarData(selectedApartment.id);
  calendarData[editingDate] = { price, occupied };
  saveCalendarData(selectedApartment.id, calendarData);
  renderCalendar();
}

function fillInquiryForm() {
  const fields = getFormFields();
  fields.apartment.value = selectedApartment.name;
  fields.arrival.value = selectedStart;
  fields.departure.value = selectedEnd;
  fields.message.value = `Pozdrav, zanima me ${selectedApartment.name} za termin ${formatDate(selectedStart)} - ${formatDate(selectedEnd)}.`;
  elements.formStatus.textContent = "";
  [fields.apartment, fields.arrival, fields.departure, fields.message].forEach(clearFieldError);
}

function validateForm() {
  const fields = getFormFields();
  let valid = true;

  Object.values(fields).forEach((field) => {
    if (!validateSingleField(field)) {
      valid = false;
    }
  });

  if (fields.arrival.value && fields.departure.value) {
    const arrival = dateToTime(fields.arrival.value);
    const departure = dateToTime(fields.departure.value);
    if (departure <= arrival) {
      setFieldError(fields.departure, "Datum odlaska mora biti nakon datuma dolaska.");
      valid = false;
    }
  }

  return valid;
}

function validateSingleField(field) {
  const value = field.value.trim();
  if (!value) {
    setFieldError(field, "Ovo polje je obavezno za unos.");
    return false;
  }

  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    setFieldError(field, "Unesi ispravnu e-mail adresu.");
    return false;
  }

  clearFieldError(field);
  return true;
}

function setFieldError(field, message) {
  const wrapper = field.closest("label");
  const error = elements.contactForm.querySelector(`[data-error-for="${field.dataset.field}"]`);
  wrapper.classList.add("has-error");
  error.textContent = message;
}

function clearFieldError(field) {
  const wrapper = field.closest("label");
  const error = elements.contactForm.querySelector(`[data-error-for="${field.dataset.field}"]`);
  wrapper.classList.remove("has-error");
  error.textContent = "";
}

function getFormFields() {
  return {
    apartment: elements.contactForm.querySelector('[data-field="apartment"]'),
    arrival: elements.contactForm.querySelector('[data-field="arrival"]'),
    departure: elements.contactForm.querySelector('[data-field="departure"]'),
    firstName: elements.contactForm.querySelector('[data-field="firstName"]'),
    lastName: elements.contactForm.querySelector('[data-field="lastName"]'),
    email: elements.contactForm.querySelector('[data-field="email"]'),
    message: elements.contactForm.querySelector('[data-field="message"]')
  };
}

function getInitialMonth() {
  const now = new Date();
  return now.getFullYear() === BOOKING_YEAR ? now.getMonth() : 0;
}

function storageKey(apartmentId) {
  return `katic-calendar-${BOOKING_YEAR}-${apartmentId}`;
}

function loadCalendarData(apartmentId) {
  try {
    return JSON.parse(localStorage.getItem(storageKey(apartmentId))) || {};
  } catch {
    return {};
  }
}

function saveCalendarData(apartmentId, data) {
  localStorage.setItem(storageKey(apartmentId), JSON.stringify(data));
}

function getDayData(iso) {
  const calendarData = loadCalendarData(selectedApartment.id);
  return {
    price: calendarData[iso]?.price || getDefaultPrice(iso),
    occupied: Boolean(calendarData[iso]?.occupied)
  };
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

function rangeHasUnavailableDate(startIso, endIso) {
  const start = dateToTime(startIso);
  const end = dateToTime(endIso);

  for (let time = start; time < end; time += 86400000) {
    const iso = timeToIsoDate(time);
    const data = getDayData(iso);
    if (data.occupied || isPastDate(iso)) {
      return true;
    }
  }

  return false;
}

function calculateTotal(startIso, endIso) {
  const start = dateToTime(startIso);
  const end = dateToTime(endIso);
  let total = 0;

  for (let time = start; time < end; time += 86400000) {
    const iso = timeToIsoDate(time);
    total += Number(getDayData(iso).price) || MIN_PRICE;
  }

  return total;
}

function getNights(startIso, endIso) {
  return Math.round((dateToTime(endIso) - dateToTime(startIso)) / 86400000);
}

function isSelectedDate(iso) {
  return iso === selectedStart || iso === selectedEnd;
}

function isInsideRange(iso) {
  if (!selectedStart || !selectedEnd) return false;
  const current = dateToTime(iso);
  return current > dateToTime(selectedStart) && current < dateToTime(selectedEnd);
}

function isPastDate(iso) {
  const now = new Date();
  if (now.getFullYear() !== BOOKING_YEAR) return false;
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return dateToTime(iso) < today;
}

function isToday(iso) {
  const now = new Date();
  if (now.getFullYear() !== BOOKING_YEAR) return false;
  return iso === toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

function dateToTime(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).getTime();
}

function toIsoDate(year, monthIndex, day) {
  return `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function timeToIsoDate(time) {
  const date = new Date(time);
  return toIsoDate(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return `${String(day).padStart(2, "0")}.${String(month).padStart(2, "0")}.${year}.`;
}

function fileName(path) {
  return path.split("/").pop();
}

function setupRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}
