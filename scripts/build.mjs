import { mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const output = path.join(root, "dist");

const publicFiles = [
  "index.html",
  "style.css",
  "script.js",
  "admin.html",
  "admin.css",
  "admin.js",
  "robots.txt",
  "sitemap.xml"
];

const publicDirectories = [
  "photos/logo",
  "photos/apartmani-web"
];

try {
  await rm(output, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
} catch (error) {
  if (error.code !== "EPERM") throw error;
  console.warn("Postojeća dist mapa je zauzeta; sadržaj se čisti pojedinačno.");
  await clearDirectoryContents(output);
}

await mkdir(output, { recursive: true });

await Promise.all(
  publicFiles.map((file) => copyFile(path.join(root, file), path.join(output, file)))
);

await Promise.all(
  publicDirectories.map((directory) =>
    copyDirectory(path.join(root, directory), path.join(output, directory))
  )
);

console.log(`Netlify paket pripremljen u ${output}`);

async function clearDirectoryContents(directory) {
  let entries;
  try {
    entries = await readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return;
    throw error;
  }

  await Promise.all(
    entries.map((entry) =>
      rm(path.join(directory, entry.name), {
        recursive: entry.isDirectory(),
        force: true,
        maxRetries: 3,
        retryDelay: 200
      })
    )
  );
}

async function copyDirectory(source, destination) {
  await mkdir(destination, { recursive: true });
  const entries = await readdir(source, { withFileTypes: true });

  await Promise.all(entries.map((entry) => {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    return entry.isDirectory()
      ? copyDirectory(sourcePath, destinationPath)
      : copyFile(sourcePath, destinationPath);
  }));
}

async function copyFile(source, destination) {
  await mkdir(path.dirname(destination), { recursive: true });
  await writeFile(destination, await readFile(source));
}
