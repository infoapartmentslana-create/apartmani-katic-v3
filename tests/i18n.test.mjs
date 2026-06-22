import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const html = readFileSync(path.join(root, "index.html"), "utf8");
const script = readFileSync(path.join(root, "script.js"), "utf8");

function readObject(constantName, nextDeclaration) {
  const start = script.indexOf(`const ${constantName} =`);
  const end = script.indexOf(`\n\n${nextDeclaration}`, start);
  assert.notEqual(start, -1, `${constantName} nije pronađen`);
  assert.notEqual(end, -1, `Kraj objekta ${constantName} nije pronađen`);

  const source = script
    .slice(start, end)
    .replace(`const ${constantName} =`, `${constantName} =`);
  const context = {};
  vm.runInNewContext(source, context);
  return context[constantName];
}

test("svaki HTML prijevodni ključ postoji na sva tri jezika", () => {
  const translations = readObject("translations", "const coralPhotos");
  const htmlKeys = [...html.matchAll(/data-i18n(?:-aria|-alt|-title|-content|-value)?="([^"]+)"/g)]
    .map((match) => match[1]);
  const uniqueKeys = [...new Set(htmlKeys)];

  for (const language of ["hr", "de", "en"]) {
    const missing = uniqueKeys.filter((key) => !(key in translations[language]));
    assert.deepEqual(missing, [], `${language} nema sve HTML prijevode`);
  }
});

test("HR, DE i EN imaju isti skup prijevodnih ključeva", () => {
  const translations = readObject("translations", "const coralPhotos");
  const croatianKeys = Object.keys(translations.hr).sort();

  assert.deepEqual(Object.keys(translations.de).sort(), croatianKeys);
  assert.deepEqual(Object.keys(translations.en).sort(), croatianKeys);
});

test("svaki dinamički prijevodni ključ postoji", () => {
  const translations = readObject("translations", "const coralPhotos");
  const dynamicKeys = [...script.matchAll(/\bt\("([^"]+)"/g)].map((match) => match[1]);
  dynamicKeys.push(
    "a11y.closeNavigation",
    "calendar.night",
    "calendar.nights",
    "calendar.unavailableRange"
  );

  for (const language of ["hr", "de", "en"]) {
    const missing = [...new Set(dynamicKeys)].filter((key) => !(key in translations[language]));
    assert.deepEqual(missing, [], `${language} nema sve dinamičke prijevode`);
  }
});

test("njemački i engleski imaju potpune detalje za sva tri apartmana", () => {
  const apartmentTranslations = readObject("apartmentTranslations", "let selectedApartment");

  for (const language of ["de", "en"]) {
    assert.equal(apartmentTranslations[language].commonAmenities.length, 10);
    assert.equal(apartmentTranslations[language].commonRules.length, 6);

    for (const apartmentId of ["apt-1", "apt-2", "apt-3"]) {
      const apartment = apartmentTranslations[language][apartmentId];
      assert.ok(apartment.floor);
      assert.ok(apartment.lead);
      assert.equal(apartment.rooms.length, 6);
    }
  }
});
