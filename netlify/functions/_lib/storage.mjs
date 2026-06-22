import { getStore } from "@netlify/blobs";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const blobStores = new Map();

function useFileStorage() {
  return process.env.KATIC_STORAGE_MODE === "file";
}

function getBlobStore(name) {
  if (!blobStores.has(name)) {
    blobStores.set(name, getStore({ name, consistency: "strong" }));
  }
  return blobStores.get(name);
}

function filePath(storeName, key) {
  const root = process.env.KATIC_FILE_STORE_DIR || path.join(process.cwd(), ".netlify", "katic-local-data");
  const store = Buffer.from(storeName).toString("base64url");
  const entry = Buffer.from(key).toString("base64url");
  return path.join(root, store, `${entry}.json`);
}

export async function getJson(storeName, key) {
  if (!useFileStorage()) {
    return getBlobStore(storeName).get(key, { consistency: "strong", type: "json" });
  }

  try {
    return JSON.parse(await readFile(filePath(storeName, key), "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export async function setJson(storeName, key, value) {
  if (!useFileStorage()) {
    return getBlobStore(storeName).setJSON(key, value);
  }

  const target = filePath(storeName, key);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, `${JSON.stringify(value, null, 2)}\n`, "utf8");
  return { modified: true };
}

export async function deleteJson(storeName, key) {
  if (!useFileStorage()) {
    await getBlobStore(storeName).delete(key);
    return;
  }

  await rm(filePath(storeName, key), { force: true });
}
