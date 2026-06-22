const BOOKING_YEAR = 2026;
const MIN_PRICE = 70;
const SUPPORTED_LANGUAGES = ["hr", "de", "en"];
const LOCALES = { hr: "hr-HR", de: "de-DE", en: "en-GB" };

const monthNames = {
  hr: ["Siječanj", "Veljača", "Ožujak", "Travanj", "Svibanj", "Lipanj", "Srpanj", "Kolovoz", "Rujan", "Listopad", "Studeni", "Prosinac"],
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]
};

const translations = {
  hr: {
    "meta.description": "Apartmani Katić u Rtini Miočići, prvi red do mora, privatni parking, WiFi i mirna obiteljska atmosfera.",
    "meta.locale": "hr_HR",
    "meta.title": "Apartmani Katić | Rtina Miočići",
    "meta.ogDescription": "Obiteljski apartmani prvi red do mora u Rtini Miočići, s privatnim parkingom, WiFi mrežom i pogledom na more.",
    "a11y.home": "Apartmani Katić početna",
    "a11y.logo": "Apartmani Katić logo",
    "a11y.openNavigation": "Otvori navigaciju",
    "a11y.closeNavigation": "Zatvori navigaciju",
    "a11y.chooseLanguage": "Odaberi jezik",
    "a11y.quickContact": "Brzi kontakt",
    "a11y.whatsapp": "Pošalji WhatsApp poruku",
    "a11y.instagram": "Otvori Instagram profil",
    "nav.home": "Početna",
    "nav.apartments": "Apartmani",
    "nav.nearby": "U blizini",
    "nav.location": "Lokacija",
    "nav.contact": "Kontakt",
    "actions.sendInquiry": "Pošalji upit",
    "actions.viewApartments": "Pogledaj apartmane",
    "actions.viewLocation": "Vidi lokaciju",
    "actions.viewMap": "Vidi kartu",
    "actions.contactUs": "Kontaktiraj nas",
    "hero.line1": "Pogled na more.",
    "hero.line2": "Dani bez žurbe.",
    "hero.line3": "Apartmani za pravi odmor.",
    "hero.copy": "Obiteljski apartmani u mirnoj lokaciji, prvi red do mora, s privatnim parkingom i pogledima koji usporavaju dan.",
    "benefits.aria": "Prednosti apartmana",
    "benefits.seaTitle": "Prvi red do mora",
    "benefits.seaCopy": "Udaljenost od prirodne plaže oko 100 m, od šljunčane oko 150 m.",
    "benefits.quietTitle": "Mirna lokacija",
    "benefits.quietCopy": "Mirna plaža i siguran ulaz u more omogućuju bezbrižne dane za cijelu obitelj.",
    "benefits.hostTitle": "Domaćinski pristup",
    "benefits.hostCopy": "Topao, jednostavan i obiteljski pristup za goste koji žele odmor bez žurbe.",
    "benefits.relaxTitle": "Opušten odmor",
    "benefits.relaxCopy": "Balkoni, klima, WiFi, privatni parking i sve što treba za lagan ljetni ritam.",
    "apartments.eyebrow": "Naši apartmani",
    "apartments.title": "Tri apartmana. Jedan miran morski ritam.",
    "apartments.copy": "Svaki apartman ima 40 m2, privatno parkirno mjesto, WiFi, jedan bračni krevet i kauč na razvlačenje. Kapacitet je 2+2.",
    "cards.coralAlt": "Balkon apartmana Coral s pogledom na more",
    "cards.pearlAlt": "Balkon apartmana Pearl s pogledom na more",
    "cards.seaAlt": "Dnevni boravak apartmana Sea",
    "cards.factsAria": "Osnovne informacije",
    "cards.guests": "2+2 osobe",
    "cards.floor1": "1. kat",
    "cards.floor2": "2. kat",
    "cards.coralCopy": "Prvi kat, balkon za mirna jutra i privatno parkirno mjesto uz objekt.",
    "cards.pearlCopy": "Smješten odmah uz Coral, praktičan za obitelji ili prijatelje koji putuju zajedno.",
    "cards.seaCopy": "Drugi kat, prozračan raspored i dobra polazna točka za plaže, šetnje i izlete.",
    "cards.fromPrice": "od 70 EUR / noć",
    "cards.details": "Detalji i termini",
    "detail.eyebrow": "Detalji apartmana",
    "detail.close": "Zatvori detalje",
    "detail.capacity": "Kapacitet",
    "detail.size": "Površina",
    "detail.beds": "Kreveti",
    "detail.bedValue": "Bračni + kauč",
    "detail.price": "Cijena",
    "detail.priceValue": "od 70 EUR",
    "detail.rooms": "Prostorije",
    "detail.amenities": "Opremljenost",
    "detail.rules": "Pravila i napomene",
    "detail.imageAlt": "Fotografija apartmana {name}",
    "calendar.eyebrow": "Kalendar 2026",
    "calendar.title": "Odaberi slobodan termin",
    "calendar.copy": "Kalendar je ograničen na 2026. godinu. Prikazane su cijene i dostupnost po danima, a gost može odabrati termin od - do i poslati upit.",
    "calendar.aria": "Kalendar raspoloživosti",
    "calendar.previousMonth": "Prethodni mjesec",
    "calendar.nextMonth": "Sljedeći mjesec",
    "calendar.free": "Slobodno",
    "calendar.selected": "Odabrano",
    "calendar.occupied": "Zauzeto",
    "calendar.past": "Prošli datum",
    "calendar.inquiryEyebrow": "Rezervacijski upit",
    "calendar.chooseDates": "Odaberi datum dolaska i datum odlaska na kalendaru.",
    "calendar.sendDates": "Pošalji upit za termin",
    "calendar.clear": "Očisti odabir",
    "calendar.unavailableRange": "Odabrani raspon sadrži zauzet ili prošli dan. Odaberi drugi termin.",
    "calendar.arrival": "Dolazak",
    "calendar.departure": "Odlazak",
    "calendar.chooseDeparture": "Sada odaberi datum odlaska.",
    "calendar.night": "noć",
    "calendar.nights": "noći",
    "calendar.estimate": "Procjena",
    "weekdays.mon": "Pon",
    "weekdays.tue": "Uto",
    "weekdays.wed": "Sri",
    "weekdays.thu": "Čet",
    "weekdays.fri": "Pet",
    "weekdays.sat": "Sub",
    "weekdays.sun": "Ned",
    "gallery.eyebrow": "Fotografije apartmana",
    "gallery.imageAlt": "Fotografija apartmana {name}",
    "nearby.eyebrow": "U blizini",
    "nearby.title": "More, plaža i sve potrebno na par minuta hoda.",
    "nearby.copy": "Apartmani su prvi red do mora. Duž obale su prirodne plaže, šljunčana plaža, mala luka, kafići i restorani u mirnom ritmu mjesta.",
    "nearby.beachAlt": "Prirodna plaža i čisto more u blizini Rtine",
    "nearby.beachTitle": "Prirodna plaža i čisto more",
    "nearby.beachCopy": "Mirna obala za jutarnje kupanje, večernju šetnju i dane bez rasporeda.",
    "nearby.localAlt": "Kava i opušten lokalni ritam u blizini apartmana",
    "nearby.localTitle": "Restorani, kafići i lokalni ritam",
    "nearby.localCopy": "U blizini su osnovni sadržaji za jednostavan i opušten boravak.",
    "nearby.tripsAlt": "Obala i izleti prema Zadru, Pagu, Ninu i Velebitu",
    "nearby.tripsLabel": "Izleti",
    "nearby.tripsCopy": "Dobra polazna točka za dnevne izlete, gradove, plaže i prirodu.",
    "about.imageAlt": "More i obala u Rtini Miočići",
    "about.eyebrow": "O nama",
    "about.title": "Mi smo obitelj Katić i s veseljem vas dočekujemo u Rtini Miočići.",
    "about.copy1": "Naši apartmani uređeni su s ciljem da se svaki gost osjeća ugodno, opušteno i kao kod kuće. Volimo miran način života uz more i obiteljsku atmosferu - upravo to želimo podijeliti i s našim gostima.",
    "about.copy2": "Bilo da dolazite na obiteljski odmor, nekoliko mirnih dana uz more ili istraživanje zadarskog kraja, želimo vam pružiti bezbrižan i ugodan boravak. Uvijek smo dostupni za preporuke, pomoć i sve male detalje koji odmor čine ljepšim.",
    "location.eyebrow": "Lokacija",
    "location.copy": "Apartmani se nalaze u Rtini Miočići, prvi red do mora. Trgovina je udaljena oko 200 m, a restorani i kafići su u krugu od 300 m.",
    "location.sea": "More",
    "location.naturalBeach": "Prirodna plaža",
    "location.pebbleBeach": "Šljunčana plaža",
    "location.shop": "Dućan",
    "location.food": "Restorani i kafići",
    "location.mapTitle": "Google karta lokacije apartmana Katić",
    "contact.eyebrow": "Kontakt",
    "contact.title": "Pošalji upit za odabrani termin.",
    "contact.copy": "Nakon odabira termina u kalendaru, apartman i datumi automatski se popune u formi.",
    "contact.direct": "Direktan kontakt",
    "contact.phone": "Mobitel",
    "contact.writeUs": "Pišite nam",
    "form.emailSubject": "Novi upit s web stranice Apartmani Katić",
    "form.fromName": "Apartmani Katić - web stranica",
    "form.apartment": "Apartman",
    "form.chooseApartment": "Odaberi apartman",
    "form.arrival": "Dolazak",
    "form.departure": "Odlazak",
    "form.firstName": "Ime",
    "form.lastName": "Prezime",
    "form.email": "E-mail",
    "form.message": "Poruka",
    "form.sending": "Slanje upita...",
    "form.success": "Hvala! Upit je uspješno poslan. Javit ćemo vam se u najkraćem roku.",
    "form.error": "Upit nije poslan. Pokušajte ponovno ili nam se javite telefonom ili e-mailom.",
    "form.greeting": "Pozdrav, zanima me {name} za termin {arrival} - {departure}.",
    "form.required": "Ovo polje je obavezno za unos.",
    "form.invalidEmail": "Unesi ispravnu e-mail adresu.",
    "form.departureAfterArrival": "Datum odlaska mora biti nakon datuma dolaska.",
    "footer.brandCopy": "Apartmani Katić, Rtina Miočići. Mirna obiteljska adresa prvi red do mora.",
    "footer.navigation": "Navigacija",
    "footer.phone": "Telefon",
    "footer.summary": "Ukratko",
    "footer.apartments": "3 apartmana po 40 m2",
    "footer.capacity": "Kapacitet 2+2",
    "footer.amenities": "WiFi i privatni parking",
    "footer.legal": "Impressum / Privatnost"
  },
  de: {
    "meta.description": "Apartments Katić in Rtina Miočići, direkt am Meer, mit Privatparkplatz, WLAN und familiärer Atmosphäre.",
    "meta.locale": "de_DE",
    "meta.title": "Apartments Katić | Rtina Miočići",
    "meta.ogDescription": "Familiengeführte Apartments direkt am Meer in Rtina Miočići, mit Privatparkplatz, WLAN und Meerblick.",
    "a11y.home": "Apartments Katić Startseite",
    "a11y.logo": "Logo der Apartments Katić",
    "a11y.openNavigation": "Navigation öffnen",
    "a11y.closeNavigation": "Navigation schließen",
    "a11y.chooseLanguage": "Sprache auswählen",
    "a11y.quickContact": "Schnellkontakt",
    "a11y.whatsapp": "WhatsApp-Nachricht senden",
    "a11y.instagram": "Instagram-Profil öffnen",
    "nav.home": "Startseite",
    "nav.apartments": "Apartments",
    "nav.nearby": "In der Nähe",
    "nav.location": "Lage",
    "nav.contact": "Kontakt",
    "actions.sendInquiry": "Anfrage senden",
    "actions.viewApartments": "Apartments ansehen",
    "actions.viewLocation": "Lage ansehen",
    "actions.viewMap": "Karte ansehen",
    "actions.contactUs": "Kontaktieren Sie uns",
    "hero.line1": "Meerblick.",
    "hero.line2": "Tage ohne Eile.",
    "hero.line3": "Apartments zum Wohlfühlen.",
    "hero.copy": "Familiengeführte Apartments in ruhiger Lage, direkt am Meer, mit Privatparkplatz und Ausblicken, die den Tag entschleunigen.",
    "benefits.aria": "Vorzüge der Apartments",
    "benefits.seaTitle": "Direkt am Meer",
    "benefits.seaCopy": "Der Naturstrand ist etwa 100 m, der Kiesstrand rund 150 m entfernt.",
    "benefits.quietTitle": "Ruhige Lage",
    "benefits.quietCopy": "Der ruhige Strand und der angenehme Zugang zum Meer sorgen für unbeschwerte Tage mit der ganzen Familie.",
    "benefits.hostTitle": "Persönlich für Sie da",
    "benefits.hostCopy": "Herzlich, unkompliziert und familiär - für Gäste, die ihren Urlaub ohne Hektik genießen möchten.",
    "benefits.relaxTitle": "Entspannt Urlaub machen",
    "benefits.relaxCopy": "Balkone, Klimaanlage, WLAN, Privatparkplatz und alles, was es für entspannte Sommertage braucht.",
    "apartments.eyebrow": "Unsere Apartments",
    "apartments.title": "Drei Apartments. Ein ruhiger Rhythmus am Meer.",
    "apartments.copy": "Jedes Apartment ist 40 m2 groß und verfügt über einen Privatparkplatz, WLAN, ein Doppelbett und ein Schlafsofa. Belegung: 2+2 Personen.",
    "cards.coralAlt": "Balkon des Apartments Coral mit Meerblick",
    "cards.pearlAlt": "Balkon des Apartments Pearl mit Meerblick",
    "cards.seaAlt": "Wohnzimmer des Apartments Sea",
    "cards.factsAria": "Grundinformationen",
    "cards.guests": "2+2 Gäste",
    "cards.floor1": "1. Stock",
    "cards.floor2": "2. Stock",
    "cards.coralCopy": "Im ersten Stock, mit einem Balkon für ruhige Morgenstunden und einem Privatparkplatz am Haus.",
    "cards.pearlCopy": "Direkt neben Coral gelegen - praktisch für Familien oder Freunde, die gemeinsam reisen.",
    "cards.seaCopy": "Im zweiten Stock, mit luftigem Grundriss und ideal als Ausgangspunkt für Strände, Spaziergänge und Ausflüge.",
    "cards.fromPrice": "ab 70 EUR / Nacht",
    "cards.details": "Details und Termine",
    "detail.eyebrow": "Apartmentdetails",
    "detail.close": "Details schließen",
    "detail.capacity": "Belegung",
    "detail.size": "Wohnfläche",
    "detail.beds": "Schlafplätze",
    "detail.bedValue": "Doppelbett + Sofa",
    "detail.price": "Preis",
    "detail.priceValue": "ab 70 EUR",
    "detail.rooms": "Räume",
    "detail.amenities": "Ausstattung",
    "detail.rules": "Hausregeln und Hinweise",
    "detail.imageAlt": "Foto des Apartments {name}",
    "calendar.eyebrow": "Kalender 2026",
    "calendar.title": "Freien Zeitraum auswählen",
    "calendar.copy": "Der Kalender ist auf das Jahr 2026 begrenzt. Preise und Verfügbarkeit werden für jeden Tag angezeigt. Wählen Sie An- und Abreise aus und senden Sie uns Ihre Anfrage.",
    "calendar.aria": "Verfügbarkeitskalender",
    "calendar.previousMonth": "Vorheriger Monat",
    "calendar.nextMonth": "Nächster Monat",
    "calendar.free": "Frei",
    "calendar.selected": "Ausgewählt",
    "calendar.occupied": "Belegt",
    "calendar.past": "Vergangenes Datum",
    "calendar.inquiryEyebrow": "Buchungsanfrage",
    "calendar.chooseDates": "Wählen Sie im Kalender Ihr Anreise- und Abreisedatum aus.",
    "calendar.sendDates": "Anfrage für diesen Zeitraum",
    "calendar.clear": "Auswahl löschen",
    "calendar.unavailableRange": "Der gewählte Zeitraum enthält einen belegten oder vergangenen Tag. Bitte wählen Sie einen anderen Zeitraum.",
    "calendar.arrival": "Anreise",
    "calendar.departure": "Abreise",
    "calendar.chooseDeparture": "Wählen Sie jetzt das Abreisedatum aus.",
    "calendar.night": "Nacht",
    "calendar.nights": "Nächte",
    "calendar.estimate": "Voraussichtlicher Preis",
    "weekdays.mon": "Mo",
    "weekdays.tue": "Di",
    "weekdays.wed": "Mi",
    "weekdays.thu": "Do",
    "weekdays.fri": "Fr",
    "weekdays.sat": "Sa",
    "weekdays.sun": "So",
    "gallery.eyebrow": "Fotos des Apartments",
    "gallery.imageAlt": "Foto des Apartments {name}",
    "nearby.eyebrow": "In der Nähe",
    "nearby.title": "Meer, Strand und alles Wichtige nur wenige Gehminuten entfernt.",
    "nearby.copy": "Die Apartments liegen direkt am Meer. Entlang der Küste finden Sie Natur- und Kiesstrände, einen kleinen Hafen sowie Cafés und Restaurants in entspannter Atmosphäre.",
    "nearby.beachAlt": "Naturstrand und klares Meer bei Rtina",
    "nearby.beachTitle": "Naturstrand und klares Meer",
    "nearby.beachCopy": "Eine ruhige Küste zum morgendlichen Schwimmen, für Abendspaziergänge und freie Tage ohne festen Plan.",
    "nearby.localAlt": "Kaffee und entspannte Atmosphäre in der Nähe der Apartments",
    "nearby.localTitle": "Restaurants, Cafés und lokales Leben",
    "nearby.localCopy": "Alles Wichtige für einen einfachen und entspannten Aufenthalt befindet sich in der Nähe.",
    "nearby.tripsAlt": "Küste und Ausflüge nach Zadar, Pag, Nin und zum Velebit",
    "nearby.tripsLabel": "Ausflüge",
    "nearby.tripsCopy": "Ein idealer Ausgangspunkt für Tagesausflüge zu Städten, Stränden und in die Natur.",
    "about.imageAlt": "Meer und Küste in Rtina Miočići",
    "about.eyebrow": "Über uns",
    "about.title": "Wir sind Familie Katić und heißen Sie in Rtina Miočići herzlich willkommen.",
    "about.copy1": "Unsere Apartments sind so eingerichtet, dass sich jeder Gast wohl, entspannt und wie zu Hause fühlt. Wir lieben das ruhige Leben am Meer und die familiäre Atmosphäre - genau das möchten wir mit unseren Gästen teilen.",
    "about.copy2": "Ob Familienurlaub, ein paar ruhige Tage am Meer oder eine Entdeckungstour durch die Region Zadar: Wir möchten Ihnen einen unbeschwerten und angenehmen Aufenthalt ermöglichen. Für Empfehlungen, Unterstützung und all die kleinen Dinge, die den Urlaub schöner machen, sind wir gerne für Sie da.",
    "location.eyebrow": "Lage",
    "location.copy": "Die Apartments befinden sich in Rtina Miočići, direkt am Meer. Ein Geschäft ist etwa 200 m entfernt, Restaurants und Cafés liegen im Umkreis von 300 m.",
    "location.sea": "Meer",
    "location.naturalBeach": "Naturstrand",
    "location.pebbleBeach": "Kiesstrand",
    "location.shop": "Geschäft",
    "location.food": "Restaurants und Cafés",
    "location.mapTitle": "Google-Karte mit der Lage der Apartments Katić",
    "contact.eyebrow": "Kontakt",
    "contact.title": "Anfrage für Ihren Wunschtermin senden.",
    "contact.copy": "Nach der Auswahl im Kalender werden Apartment und Reisedaten automatisch in das Formular übernommen.",
    "contact.direct": "Direkter Kontakt",
    "contact.phone": "Telefon",
    "contact.writeUs": "Schreiben Sie uns",
    "form.emailSubject": "Neue Anfrage über die Website Apartments Katić",
    "form.fromName": "Apartments Katić - Website",
    "form.apartment": "Apartment",
    "form.chooseApartment": "Apartment auswählen",
    "form.arrival": "Anreise",
    "form.departure": "Abreise",
    "form.firstName": "Vorname",
    "form.lastName": "Nachname",
    "form.email": "E-Mail",
    "form.message": "Nachricht",
    "form.sending": "Anfrage wird gesendet...",
    "form.success": "Vielen Dank! Ihre Anfrage wurde erfolgreich gesendet. Wir melden uns so schnell wie möglich bei Ihnen.",
    "form.error": "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder kontaktieren Sie uns telefonisch oder per E-Mail.",
    "form.greeting": "Guten Tag, ich interessiere mich für das Apartment {name} vom {arrival} bis zum {departure}.",
    "form.required": "Dieses Feld ist erforderlich.",
    "form.invalidEmail": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    "form.departureAfterArrival": "Das Abreisedatum muss nach dem Anreisedatum liegen.",
    "footer.brandCopy": "Apartments Katić, Rtina Miočići. Eine ruhige, familiengeführte Adresse direkt am Meer.",
    "footer.navigation": "Navigation",
    "footer.phone": "Telefon",
    "footer.summary": "Auf einen Blick",
    "footer.apartments": "3 Apartments mit je 40 m2",
    "footer.capacity": "Belegung 2+2",
    "footer.amenities": "WLAN und Privatparkplatz",
    "footer.legal": "Impressum / Datenschutz"
  },
  en: {
    "meta.description": "Apartments Katić in Rtina Miočići, right by the sea, with private parking, Wi-Fi and a warm family atmosphere.",
    "meta.locale": "en_GB",
    "meta.title": "Apartments Katić | Rtina Miočići",
    "meta.ogDescription": "Family-run seaside apartments in Rtina Miočići with private parking, Wi-Fi and sea views.",
    "a11y.home": "Apartments Katić home",
    "a11y.logo": "Apartments Katić logo",
    "a11y.openNavigation": "Open navigation",
    "a11y.closeNavigation": "Close navigation",
    "a11y.chooseLanguage": "Choose language",
    "a11y.quickContact": "Quick contact",
    "a11y.whatsapp": "Send a WhatsApp message",
    "a11y.instagram": "Open Instagram profile",
    "nav.home": "Home",
    "nav.apartments": "Apartments",
    "nav.nearby": "Nearby",
    "nav.location": "Location",
    "nav.contact": "Contact",
    "actions.sendInquiry": "Send inquiry",
    "actions.viewApartments": "View apartments",
    "actions.viewLocation": "View location",
    "actions.viewMap": "View map",
    "actions.contactUs": "Contact us",
    "hero.line1": "Sea views.",
    "hero.line2": "Unhurried days.",
    "hero.line3": "Apartments made for real rest.",
    "hero.copy": "Family-run apartments in a peaceful setting, right by the sea, with private parking and views that make every day feel slower.",
    "benefits.aria": "Apartment highlights",
    "benefits.seaTitle": "Right by the sea",
    "benefits.seaCopy": "The natural beach is about 100 m away and the pebble beach around 150 m.",
    "benefits.quietTitle": "Peaceful location",
    "benefits.quietCopy": "A quiet beach and easy access to the sea make for carefree days with the whole family.",
    "benefits.hostTitle": "A personal welcome",
    "benefits.hostCopy": "Warm, uncomplicated and family-run - for guests who want a genuinely unhurried holiday.",
    "benefits.relaxTitle": "Easy-going holidays",
    "benefits.relaxCopy": "Balconies, air conditioning, Wi-Fi, private parking and everything you need for relaxed summer days.",
    "apartments.eyebrow": "Our apartments",
    "apartments.title": "Three apartments. One peaceful rhythm by the sea.",
    "apartments.copy": "Each apartment is 40 m2 and includes a private parking space, Wi-Fi, one double bed and a sofa bed. Capacity: 2+2 guests.",
    "cards.coralAlt": "Coral apartment balcony with a sea view",
    "cards.pearlAlt": "Pearl apartment balcony with a sea view",
    "cards.seaAlt": "Sea apartment living room",
    "cards.factsAria": "Key information",
    "cards.guests": "2+2 guests",
    "cards.floor1": "1st floor",
    "cards.floor2": "2nd floor",
    "cards.coralCopy": "On the first floor, with a balcony for peaceful mornings and a private parking space beside the property.",
    "cards.pearlCopy": "Located next to Coral, making it a practical choice for families or friends travelling together.",
    "cards.seaCopy": "On the second floor, with an airy layout and an ideal base for beaches, walks and day trips.",
    "cards.fromPrice": "from 70 EUR / night",
    "cards.details": "Details and availability",
    "detail.eyebrow": "Apartment details",
    "detail.close": "Close details",
    "detail.capacity": "Capacity",
    "detail.size": "Floor area",
    "detail.beds": "Beds",
    "detail.bedValue": "Double bed + sofa",
    "detail.price": "Price",
    "detail.priceValue": "from 70 EUR",
    "detail.rooms": "Rooms",
    "detail.amenities": "Amenities",
    "detail.rules": "House rules and notes",
    "detail.imageAlt": "Photo of apartment {name}",
    "calendar.eyebrow": "2026 calendar",
    "calendar.title": "Choose an available stay",
    "calendar.copy": "The calendar is limited to 2026. Daily prices and availability are shown below. Select your arrival and departure dates, then send us an inquiry.",
    "calendar.aria": "Availability calendar",
    "calendar.previousMonth": "Previous month",
    "calendar.nextMonth": "Next month",
    "calendar.free": "Available",
    "calendar.selected": "Selected",
    "calendar.occupied": "Booked",
    "calendar.past": "Past date",
    "calendar.inquiryEyebrow": "Booking inquiry",
    "calendar.chooseDates": "Select your arrival and departure dates in the calendar.",
    "calendar.sendDates": "Inquire about these dates",
    "calendar.clear": "Clear selection",
    "calendar.unavailableRange": "The selected range includes a booked or past date. Please choose different dates.",
    "calendar.arrival": "Arrival",
    "calendar.departure": "Departure",
    "calendar.chooseDeparture": "Now select your departure date.",
    "calendar.night": "night",
    "calendar.nights": "nights",
    "calendar.estimate": "Estimated price",
    "weekdays.mon": "Mon",
    "weekdays.tue": "Tue",
    "weekdays.wed": "Wed",
    "weekdays.thu": "Thu",
    "weekdays.fri": "Fri",
    "weekdays.sat": "Sat",
    "weekdays.sun": "Sun",
    "gallery.eyebrow": "Apartment photos",
    "gallery.imageAlt": "Photo of apartment {name}",
    "nearby.eyebrow": "Nearby",
    "nearby.title": "The sea, beaches and daily essentials within a few minutes' walk.",
    "nearby.copy": "The apartments are right by the sea. Along the coast you will find natural and pebble beaches, a small harbour, cafés and restaurants, all with the relaxed pace of a seaside village.",
    "nearby.beachAlt": "Natural beach and clear sea near Rtina",
    "nearby.beachTitle": "Natural beach and clear sea",
    "nearby.beachCopy": "A peaceful shoreline for morning swims, evening walks and days with no schedule.",
    "nearby.localAlt": "Coffee and a relaxed local atmosphere near the apartments",
    "nearby.localTitle": "Restaurants, cafés and local life",
    "nearby.localCopy": "Everyday essentials for an easy and comfortable stay are all close by.",
    "nearby.tripsAlt": "The coast and day trips to Zadar, Pag, Nin and Velebit",
    "nearby.tripsLabel": "Day trips",
    "nearby.tripsCopy": "A convenient base for day trips to historic towns, beaches and the surrounding countryside.",
    "about.imageAlt": "The sea and coastline in Rtina Miočići",
    "about.eyebrow": "About us",
    "about.title": "We are the Katić family, and we look forward to welcoming you to Rtina Miočići.",
    "about.copy1": "Our apartments are designed to make every guest feel comfortable, relaxed and at home. We love the peaceful pace of life by the sea and its warm family atmosphere - and that is exactly what we hope to share with our guests.",
    "about.copy2": "Whether you are planning a family holiday, a few quiet days by the sea or a chance to explore the Zadar region, we want your stay to feel easy and carefree. We are always happy to help with recommendations and all the little details that make a holiday special.",
    "location.eyebrow": "Location",
    "location.copy": "The apartments are located in Rtina Miočići, right by the sea. A shop is about 200 m away, while restaurants and cafés are within 300 m.",
    "location.sea": "Sea",
    "location.naturalBeach": "Natural beach",
    "location.pebbleBeach": "Pebble beach",
    "location.shop": "Shop",
    "location.food": "Restaurants and cafés",
    "location.mapTitle": "Google map showing the location of Apartments Katić",
    "contact.eyebrow": "Contact",
    "contact.title": "Send an inquiry for your preferred dates.",
    "contact.copy": "Once you choose dates in the calendar, the apartment and travel dates will be added to the form automatically.",
    "contact.direct": "Contact us directly",
    "contact.phone": "Phone",
    "contact.writeUs": "Message us",
    "form.emailSubject": "New inquiry from the Apartments Katić website",
    "form.fromName": "Apartments Katić - website",
    "form.apartment": "Apartment",
    "form.chooseApartment": "Choose an apartment",
    "form.arrival": "Arrival",
    "form.departure": "Departure",
    "form.firstName": "First name",
    "form.lastName": "Last name",
    "form.email": "Email",
    "form.message": "Message",
    "form.sending": "Sending your inquiry...",
    "form.success": "Thank you! Your inquiry has been sent successfully. We will get back to you as soon as possible.",
    "form.error": "Your inquiry could not be sent. Please try again or contact us by phone or email.",
    "form.greeting": "Hello, I am interested in apartment {name} from {arrival} to {departure}.",
    "form.required": "This field is required.",
    "form.invalidEmail": "Please enter a valid email address.",
    "form.departureAfterArrival": "The departure date must be after the arrival date.",
    "footer.brandCopy": "Apartments Katić, Rtina Miočići. A peaceful, family-run place to stay right by the sea.",
    "footer.navigation": "Navigation",
    "footer.phone": "Phone",
    "footer.summary": "At a glance",
    "footer.apartments": "3 apartments, each 40 m2",
    "footer.capacity": "Capacity 2+2",
    "footer.amenities": "Wi-Fi and private parking",
    "footer.legal": "Legal notice / Privacy"
  }
};

const coralPhotos = [
  "photos/apartmani-web/coral/8159D1B0-5C84-4DAF-9D69-7463F8DA547C.webp",
  "photos/apartmani-web/coral/IMG_4596.webp",
  "photos/apartmani-web/coral/IMG_4612.webp",
  "photos/apartmani-web/coral/IMG_4613.webp",
  "photos/apartmani-web/coral/IMG_4608.webp",
  "photos/apartmani-web/coral/IMG_4611.webp",
  "photos/apartmani-web/coral/IMG_4610.webp",
  "photos/apartmani-web/coral/IMG_4609.webp",
  "photos/apartmani-web/coral/IMG_4604.webp",
  "photos/apartmani-web/coral/IMG_4602.webp",
  "photos/apartmani-web/coral/IMG_4603.webp",
  "photos/apartmani-web/coral/IMG_4605.webp",
  "photos/apartmani-web/coral/IMG_4606.webp",
  "photos/apartmani-web/coral/IMG_4607.webp",
  "photos/apartmani-web/coral/IMG_4601.webp"
];

const pearlPhotos = [
  "photos/apartmani-web/pearl/IMG_4593.webp",
  "photos/apartmani-web/pearl/IMG_4594.webp",
  "photos/apartmani-web/pearl/IMG_4595.webp",
  "photos/apartmani-web/pearl/IMG_4589.webp",
  "photos/apartmani-web/pearl/IMG_4590.webp",
  "photos/apartmani-web/pearl/IMG_4591.webp",
  "photos/apartmani-web/pearl/IMG_4592.webp",
  "photos/apartmani-web/pearl/IMG_4584.webp",
  "photos/apartmani-web/pearl/IMG_4585.webp",
  "photos/apartmani-web/pearl/IMG_4586.webp",
  "photos/apartmani-web/pearl/IMG_4587.webp",
  "photos/apartmani-web/pearl/IMG_4588.webp",
  "photos/apartmani-web/pearl/IMG_4583.webp",
  "photos/apartmani-web/pearl/IMG_4582.webp"
];

const seaPhotos = [
  "photos/apartmani-web/sea/1.webp",
  "photos/apartmani-web/sea/4.webp",
  "photos/apartmani-web/sea/2.webp",
  "photos/apartmani-web/sea/3.webp",
  "photos/apartmani-web/pearl/IMG_4593.webp",
  "photos/apartmani-web/pearl/IMG_4584.webp",
  "photos/apartmani-web/coral/8159D1B0-5C84-4DAF-9D69-7463F8DA547C.webp",
  "photos/apartmani-web/coral/IMG_4602.webp",
  "photos/apartmani-web/okolica/IMG_1509.webp",
  "photos/apartmani-web/okolica/IMG_3703.webp",
  "photos/apartmani-web/okolica/116c75e2-2ebb-449c-b381-b6fed0ae2f91.webp"
];

const apartments = [
  {
    id: "apt-1",
    name: "Coral",
    floor: "1. kat, jedan od dva apartmana jedan do drugog",
    image: "photos/apartmani-web/coral/IMG_4608.webp",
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
    image: "photos/apartmani-web/pearl/IMG_4595.webp",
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
    image: "photos/apartmani-web/sea/1.webp",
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

const apartmentTranslations = {
  de: {
    commonAmenities: [
      "WLAN",
      "Klimaanlage",
      "Kühlschrank",
      "Mikrowelle",
      "Wasserkocher",
      "Grundausstattung an Geschirr und Besteck",
      "Fernseher",
      "Handtücher",
      "Bettwäsche",
      "Haartrockner"
    ],
    commonRules: [
      "Check-in: 15:00 bis 20:00 Uhr (oder nach Vereinbarung)",
      "Check-out: bis 10:00 Uhr",
      "Haustiere sind nicht gestattet",
      "Partys und laute Zusammenkünfte sind nicht gestattet",
      "Rauchen im Apartment ist nicht gestattet",
      "Der Mindestpreis pro Nacht beträgt 70 EUR"
    ],
    "apt-1": {
      floor: "1. Stock, eines von zwei nebeneinanderliegenden Apartments",
      lead: "Helles 40-m2-Apartment im ersten Stock - ideal für einen entspannten Aufenthalt zu zweit oder mit der Familie bis zu vier Personen.",
      rooms: [
        "Wohnzimmer mit Schlafsofa",
        "Schlafzimmer mit Doppelbett",
        "Küche mit Essbereich",
        "Badezimmer mit Dusche",
        "Privater Balkon",
        "Privatparkplatz"
      ]
    },
    "apt-2": {
      floor: "1. Stock, direkt neben dem Apartment Coral",
      lead: "Komfortables, modern eingerichtetes Apartment mit warmer Atmosphäre - ideal für einen ruhigen Familienurlaub am Meer.",
      rooms: [
        "Wohnzimmer mit Schlafsofa",
        "Schlafzimmer mit Doppelbett",
        "Ausgestattete Küche",
        "Badezimmer",
        "Privater Balkon",
        "Privatparkplatz"
      ],
      rules: [
        "Check-in: 15:00 bis 20:00 Uhr (oder nach Vereinbarung)",
        "Check-out: bis 10:00 Uhr",
        "Haustiere sind nicht gestattet",
        "Bitte beachten Sie die Nachtruhe ab 22:00 Uhr",
        "Rauchen im Apartment ist nicht gestattet",
        "Der Mindestpreis pro Nacht beträgt 70 EUR"
      ]
    },
    "apt-3": {
      floor: "2. Stock",
      lead: "Geräumiges Apartment mit mediterranem Flair und gemütlichem Balkon für entspannte Sommerabende am Meer.",
      rooms: [
        "Wohnzimmer mit Schlafsofa",
        "Schlafzimmer mit Doppelbett",
        "Küche mit Essbereich",
        "Badezimmer",
        "Privater Balkon",
        "Privatparkplatz"
      ]
    }
  },
  en: {
    commonAmenities: [
      "Wi-Fi",
      "Air conditioning",
      "Refrigerator",
      "Microwave",
      "Electric kettle",
      "Essential cookware and tableware",
      "TV",
      "Towels",
      "Bed linen",
      "Hair dryer"
    ],
    commonRules: [
      "Check-in: 3:00 pm to 8:00 pm (or by arrangement)",
      "Check-out: by 10:00 am",
      "Pets are not allowed",
      "Parties and loud gatherings are not allowed",
      "Smoking is not allowed inside the apartment",
      "The minimum nightly price is 70 EUR"
    ],
    "apt-1": {
      floor: "1st floor, one of two neighbouring apartments",
      lead: "A bright 40-m2 apartment on the first floor, ideal for a relaxing stay for couples or families of up to four guests.",
      rooms: [
        "Living room with a sofa bed",
        "Bedroom with one double bed",
        "Kitchen and dining area",
        "Bathroom with shower",
        "Private balcony",
        "Private parking space"
      ]
    },
    "apt-2": {
      floor: "1st floor, directly next to apartment Coral",
      lead: "A comfortable, modern apartment with a warm atmosphere, ideal for a peaceful family holiday close to the sea.",
      rooms: [
        "Living room with a sofa bed",
        "Bedroom with a double bed",
        "Equipped kitchen",
        "Bathroom",
        "Private balcony",
        "Private parking space"
      ],
      rules: [
        "Check-in: 3:00 pm to 8:00 pm (or by arrangement)",
        "Check-out: by 10:00 am",
        "Pets are not allowed",
        "Please observe quiet hours after 10:00 pm",
        "Smoking is not allowed inside the apartment",
        "The minimum nightly price is 70 EUR"
      ]
    },
    "apt-3": {
      floor: "2nd floor",
      lead: "A spacious apartment with a Mediterranean feel and a comfortable balcony for relaxed summer evenings by the coast.",
      rooms: [
        "Living room with a sofa bed",
        "Bedroom with a double bed",
        "Kitchen with dining area",
        "Bathroom",
        "Private balcony",
        "Private parking space"
      ]
    }
  }
};

let selectedApartment = apartments[0];
let currentLanguage = getInitialLanguage();
let visibleMonth = getInitialMonth();
let selectedStart = null;
let selectedEnd = null;
let selectionError = "";
let sharedCalendarData = {};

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
  contactForm: document.querySelector("[data-contact-form]"),
  formStatus: document.querySelector("[data-form-status]"),
  mapFrame: document.querySelector("[data-map-frame]"),
  languageSwitcher: document.querySelector("[data-language-switcher]"),
  languageToggle: document.querySelector("[data-language-toggle]"),
  languageCurrent: document.querySelector("[data-language-current]")
};

init();

async function init() {
  bindNavigation();
  bindLanguageSwitcher();
  bindApartmentCards();
  bindCalendar();
  bindContactForm();
  applyLanguage(currentLanguage, false);
  setupRevealAnimations();
  await loadSharedCalendarData();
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
    elements.navToggle.setAttribute("aria-label", t(isOpen ? "a11y.closeNavigation" : "a11y.openNavigation"));
    elements.header.classList.add("is-visible");
    if (!isOpen) {
      showHeaderTemporarily();
    }
  });

  elements.siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      elements.siteNav.classList.remove("is-open");
      elements.navToggle.setAttribute("aria-expanded", "false");
      elements.navToggle.setAttribute("aria-label", t("a11y.openNavigation"));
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
      applyLanguage(language);
      closeMenu();
    });
  });

  document.addEventListener("click", (event) => {
    if (!elements.languageSwitcher.contains(event.target)) {
      closeMenu();
    }
  });
}

function applyLanguage(language, persist = true) {
  currentLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : "hr";
  document.documentElement.lang = currentLanguage;
  document.title = t("meta.title");
  elements.languageCurrent.textContent = currentLanguage.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = t(element.dataset.i18nAlt);
  });
  document.querySelectorAll("[data-i18n-title]").forEach((element) => {
    element.title = t(element.dataset.i18nTitle);
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", t(element.dataset.i18nContent));
  });
  document.querySelectorAll("[data-i18n-value]").forEach((element) => {
    element.value = t(element.dataset.i18nValue);
  });
  elements.navToggle.setAttribute(
    "aria-label",
    t(elements.siteNav.classList.contains("is-open") ? "a11y.closeNavigation" : "a11y.openNavigation")
  );

  elements.languageSwitcher.querySelectorAll("[data-language-option]").forEach((button) => {
    const isActive = button.dataset.languageOption === currentLanguage;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  if (persist) {
    try {
      window.localStorage.setItem("katic-language", currentLanguage);
    } catch {
      // The site still works when browser storage is unavailable.
    }
  }

  updateMapLanguage();
  clearTranslatedMessages();
  setApartment(selectedApartment, false, false);
}

function t(key, replacements = {}) {
  const value = translations[currentLanguage]?.[key] ?? translations.hr[key] ?? key;
  return Object.entries(replacements).reduce(
    (text, [name, replacement]) => text.replaceAll(`{${name}}`, replacement),
    value
  );
}

function getInitialLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem("katic-language");
    if (SUPPORTED_LANGUAGES.includes(savedLanguage)) return savedLanguage;
  } catch {
    // Croatian remains the default when browser storage is unavailable.
  }
  return "hr";
}

function updateMapLanguage() {
  if (!elements.mapFrame) return;
  const mapUrl = new URL(elements.mapFrame.src);
  mapUrl.searchParams.set("hl", currentLanguage);
  const nextSource = mapUrl.toString();
  if (elements.mapFrame.src !== nextSource) elements.mapFrame.src = nextSource;
}

function clearTranslatedMessages() {
  elements.formStatus.textContent = "";
  elements.formStatus.classList.remove("is-error");
  elements.contactForm.querySelectorAll(".form-error").forEach((error) => {
    error.textContent = "";
    error.closest("label")?.classList.remove("has-error");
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

  elements.sendInquiry.addEventListener("click", () => {
    if (!selectedStart || !selectedEnd) return;
    fillInquiryForm();
    document.querySelector("#kontakt").scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function bindContactForm() {
  elements.contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const isValid = validateForm();
    if (!isValid) {
      elements.formStatus.textContent = "";
      return;
    }

    const submitButton = elements.contactForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    elements.contactForm.setAttribute("aria-busy", "true");
    elements.formStatus.classList.remove("is-error");
    elements.formStatus.textContent = t("form.sending");

    try {
      const formData = new FormData(elements.contactForm);
      const payload = Object.fromEntries(formData.entries());
      payload.name = `${payload.firstName} ${payload.lastName}`.trim();
      payload.replyto = payload.email;
      payload.language = currentLanguage.toUpperCase();

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();

      if (!response.ok || !result.success) throw new Error(result.message || "Submission failed");

      elements.contactForm.reset();
      selectedStart = null;
      selectedEnd = null;
      selectionError = "";
      renderCalendar();
      elements.formStatus.textContent = t("form.success");
    } catch {
      elements.formStatus.classList.add("is-error");
      elements.formStatus.textContent = t("form.error");
    } finally {
      submitButton.disabled = false;
      elements.contactForm.removeAttribute("aria-busy");
    }
  });

  elements.contactForm.querySelectorAll("[data-field]").forEach((field) => {
    field.addEventListener("input", () => validateSingleField(field));
    field.addEventListener("change", () => validateSingleField(field));
  });
}

function setApartment(apartment, shouldScroll, resetSelection = true) {
  selectedApartment = apartment;
  if (resetSelection) {
    selectedStart = null;
    selectedEnd = null;
    selectionError = "";
  }

  const content = getApartmentContent(apartment);

  elements.detailTitle.textContent = apartment.name;
  elements.detailLead.textContent = content.lead;
  elements.detailImage.src = apartment.image;
  elements.detailImage.alt = t("detail.imageAlt", { name: apartment.name });
  elements.detailFloor.textContent = content.floor;
  elements.bookingApartment.textContent = apartment.name;

  renderList(elements.roomList, content.rooms);
  renderList(elements.amenityList, content.amenities);
  renderList(elements.ruleList, content.rules);
  renderGallery();
  renderCalendar();

  if (shouldScroll) {
    elements.detail.classList.remove("is-hidden");
    elements.detail.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function getApartmentContent(apartment) {
  if (currentLanguage === "hr") return apartment;
  const languageContent = apartmentTranslations[currentLanguage];
  const apartmentContent = languageContent[apartment.id];
  return {
    ...apartment,
    ...apartmentContent,
    amenities: languageContent.commonAmenities,
    rules: apartmentContent.rules || languageContent.commonRules
  };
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
  const gallery = selectedApartment.gallery || [];
  gallery.forEach((src) => {
    const tile = document.createElement("div");
    tile.className = "gallery-tile";

    const image = document.createElement("img");
    image.src = src;
    image.alt = t("gallery.imageAlt", { name: `${selectedApartment.name} - ${fileName(src)}` });
    image.loading = "lazy";
    image.decoding = "async";
    tile.append(image);

    elements.detailGallery.append(tile);
  });
}

function renderCalendar() {
  const monthLabel = `${monthNames[currentLanguage][visibleMonth]} ${BOOKING_YEAR}`;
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
    if (data.occupied || isPastDate(iso)) {
      button.disabled = true;
    }

    const dayState = data.occupied
      ? t("calendar.occupied")
      : isPastDate(iso)
        ? t("calendar.past")
        : t("calendar.free");
    button.setAttribute("aria-label", `${formatDate(iso)}, ${data.price} EUR, ${dayState}`);

    button.addEventListener("click", () => {
      selectBookingDate(iso);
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
    selectionError = "calendar.unavailableRange";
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
    elements.selectionSummary.innerHTML = `<p class="error-text">${t(selectionError)}</p>`;
    return;
  }

  if (!selectedStart) {
    elements.selectionSummary.innerHTML = `<p>${t("calendar.chooseDates")}</p>`;
    return;
  }

  if (!selectedEnd) {
    elements.selectionSummary.innerHTML = `
      <strong>${selectedApartment.name}</strong>
      <p>${t("calendar.arrival")}: ${formatDate(selectedStart)}</p>
      <p>${t("calendar.chooseDeparture")}</p>
    `;
    return;
  }

  const nights = getNights(selectedStart, selectedEnd);
  const total = calculateTotal(selectedStart, selectedEnd);
  elements.selectionSummary.innerHTML = `
    <strong>${selectedApartment.name}</strong>
    <p>${t("calendar.arrival")}: ${formatDate(selectedStart)}</p>
    <p>${t("calendar.departure")}: ${formatDate(selectedEnd)}</p>
    <p>${nights} ${t(nights === 1 ? "calendar.night" : "calendar.nights")}</p>
    <p class="total">${t("calendar.estimate")}: ${total} EUR</p>
  `;
}

function fillInquiryForm() {
  const fields = getFormFields();
  fields.apartment.value = selectedApartment.name;
  fields.arrival.value = selectedStart;
  fields.departure.value = selectedEnd;
  fields.message.value = t("form.greeting", {
    name: selectedApartment.name,
    arrival: formatDate(selectedStart),
    departure: formatDate(selectedEnd)
  });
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
      setFieldError(fields.departure, t("form.departureAfterArrival"));
      valid = false;
    }
  }

  return valid;
}

function validateSingleField(field) {
  const value = field.value.trim();
  if (!value) {
    setFieldError(field, t("form.required"));
    return false;
  }

  if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    setFieldError(field, t("form.invalidEmail"));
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

async function loadSharedCalendarData() {
  try {
    const response = await fetch("/api/calendar", {
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) return;
    const data = await response.json();
    sharedCalendarData = data.apartments || {};
  } catch {
    sharedCalendarData = {};
  }
}

function getDayData(iso) {
  const calendarData = sharedCalendarData[selectedApartment.id] || {};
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
  return new Intl.DateTimeFormat(LOCALES[currentLanguage], {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(new Date(year, month - 1, day));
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
