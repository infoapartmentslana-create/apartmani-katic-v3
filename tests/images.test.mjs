import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = path.resolve(import.meta.dirname, "..");
const sourceFiles = ["index.html", "script.js", "style.css", "admin.html", "admin.js"];
const publicImageRoots = ["photos/apartmani-web", "photos/logo"];

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

test("sve lokalne slikovne reference koriste WebP i postoje", () => {
  const source = sourceFiles
    .map((file) => readFileSync(path.join(root, file), "utf8"))
    .join("\n");
  const references = [...source.matchAll(/photos\/[A-Za-z0-9_./ -]+\.(?:webp|jpe?g|png)/gi)]
    .map((match) => match[0]);

  assert.ok(references.length > 0);
  assert.deepEqual(
    [...new Set(references.filter((reference) => !reference.endsWith(".webp")))],
    []
  );
  assert.deepEqual(
    [...new Set(references.filter((reference) => !existsSync(path.join(root, reference))))],
    []
  );
});

test("javne mape ne sadrže stare JPG ili PNG kopije", () => {
  const publicImages = publicImageRoots.flatMap((directory) => walk(path.join(root, directory)));
  const oldFormats = publicImages.filter((file) => /\.(?:jpe?g|png)$/i.test(file));

  assert.deepEqual(oldFormats, []);
  assert.equal(publicImages.filter((file) => /\.webp$/i.test(file)).length, 40);
});
