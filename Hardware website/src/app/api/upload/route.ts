import { promises as fs } from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { hasVercelBlob } from "@/lib/catalogue-store";

const MAX_IMAGE_BYTES = 4 * 1024 * 1024; // 4 MB

function isAuthorized(pin: unknown): boolean {
  const expected = process.env.ADMIN_PIN?.trim() || "781008";
  return typeof pin === "string" && pin.trim() === expected;
}

function sanitizeFilename(name: string): string {
  const ext = path.extname(name).toLowerCase() || ".jpg";
  const base = path
    .basename(name, ext)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const allowedExt = [".jpg", ".jpeg", ".png", ".webp"].includes(ext)
    ? ext
    : ".jpg";
  return `${base || "product"}-${Date.now()}${allowedExt}`;
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const pin = formData.get("pin");

    if (!isAuthorized(pin)) {
      return NextResponse.json(
        { error: "Invalid admin passcode." },
        { status: 401 }
      );
    }

    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image file to upload." },
        { status: 400 }
      );
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json(
        { error: "Only image files (.jpg, .png, .webp) are supported." },
        { status: 400 }
      );
    }

    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image must be under 4 MB." },
        { status: 400 }
      );
    }

    const safeName = sanitizeFilename(file.name);

    if (hasVercelBlob()) {
      try {
        const blob = await put(`catalogue/images/${safeName}`, file, {
          access: "public",
          addRandomSuffix: true,
        });
        return NextResponse.json({ url: blob.url }, { status: 200 });
      } catch {
        const blob = await put(`catalogue/images/${safeName}`, file, {
          access: "private",
          addRandomSuffix: true,
        });
        const proxyUrl = `/api/blob-image?pathname=${encodeURIComponent(blob.pathname)}`;
        return NextResponse.json({ url: proxyUrl }, { status: 200 });
      }
    }

    if (process.env.VERCEL) {
      return NextResponse.json(
        {
          error:
            "Connect a Vercel Blob store in your Vercel Storage tab to upload images in production.",
        },
        { status: 503 }
      );
    }

    const uploadDir = path.join(process.cwd(), "public", "images", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });
    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadDir, safeName), buffer);

    return NextResponse.json(
      { url: `/images/uploads/${safeName}` },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : "Image upload failed.",
      },
      { status: 500 }
    );
  }
}
