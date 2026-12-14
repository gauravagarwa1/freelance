import { promises as fs } from "node:fs";
import path from "node:path";
import { get, put } from "@vercel/blob";
import {
  HARDWARE_CATEGORIES,
  type HardwareCategory,
} from "@/data/catalogue";

export type StorageMode = "vercel-blob" | "local-json" | "readonly-fallback";

const DATA_FILE_PATH = path.join(process.cwd(), "data", "catalogue.json");
const BLOB_PATHNAME = "catalogue/catalogue.json";

export function hasVercelBlob(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN?.trim() ||
      process.env.BLOB_STORE_ID?.trim()
  );
}

export function slugifyId(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

async function streamToString(stream: ReadableStream<Uint8Array>): Promise<string> {
  return await new Response(stream).text();
}

async function readLocalCatalogue(): Promise<HardwareCategory[]> {
  try {
    const raw = await fs.readFile(DATA_FILE_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Seed local JSON file from defaults on first access
  }

  try {
    await fs.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true });
    await fs.writeFile(
      DATA_FILE_PATH,
      JSON.stringify(HARDWARE_CATEGORIES, null, 2),
      "utf8"
    );
  } catch {
    // Read-only filesystem fallback (e.g. Vercel without Blob attached)
  }

  return HARDWARE_CATEGORIES;
}

async function writeLocalCatalogue(categories: HardwareCategory[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE_PATH), { recursive: true });
  await fs.writeFile(
    DATA_FILE_PATH,
    JSON.stringify(categories, null, 2),
    "utf8"
  );
}

async function readBlobCatalogue(): Promise<HardwareCategory[] | null> {
  if (!hasVercelBlob()) return null;

  let result = null;
  try {
    result = await get(BLOB_PATHNAME, { access: "private", useCache: false });
  } catch {
    try {
      result = await get(BLOB_PATHNAME, { access: "public" });
    } catch {
      return null;
    }
  }

  if (!result || result.statusCode !== 200 || !result.stream) {
    return HARDWARE_CATEGORIES;
  }

  const text = await streamToString(result.stream);
  const parsed = JSON.parse(text);
  return Array.isArray(parsed) ? parsed : HARDWARE_CATEGORIES;
}

async function writeBlobCatalogue(categories: HardwareCategory[]): Promise<void> {
  const payload = JSON.stringify(categories, null, 2);

  try {
    await put(BLOB_PATHNAME, payload, {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
  } catch {
    await put(BLOB_PATHNAME, payload, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 60,
    });
  }
}

export async function getCatalogueData(): Promise<{
  categories: HardwareCategory[];
  storageMode: StorageMode;
}> {
  if (hasVercelBlob()) {
    try {
      const blobData = await readBlobCatalogue();
      if (blobData) {
        return { categories: blobData, storageMode: "vercel-blob" };
      }
    } catch {
      // Fall back to default categories if Blob read fails on initial setup
    }
    return { categories: HARDWARE_CATEGORIES, storageMode: "vercel-blob" };
  }

  const local = await readLocalCatalogue();
  const isVercelReadOnly = Boolean(process.env.VERCEL);
  return {
    categories: local,
    storageMode: isVercelReadOnly ? "readonly-fallback" : "local-json",
  };
}

export async function saveCatalogueData(
  categories: HardwareCategory[]
): Promise<StorageMode> {
  if (hasVercelBlob()) {
    await writeBlobCatalogue(categories);
    return "vercel-blob";
  }

  if (process.env.VERCEL) {
    throw new Error(
      "Create and connect a Vercel Blob store in your Vercel project's Storage tab (auto-provisions without external keys), then redeploy."
    );
  }

  await writeLocalCatalogue(categories);
  return "local-json";
}
