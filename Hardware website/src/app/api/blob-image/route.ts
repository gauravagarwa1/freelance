import { NextRequest, NextResponse } from "next/server";
import { get } from "@vercel/blob";
import { hasVercelBlob } from "@/lib/catalogue-store";

export async function GET(req: NextRequest) {
  const pathname = req.nextUrl.searchParams.get("pathname")?.trim();
  if (!pathname || !pathname.startsWith("catalogue/images/")) {
    return NextResponse.json({ error: "Invalid image path" }, { status: 400 });
  }

  if (!hasVercelBlob()) {
    return NextResponse.json(
      { error: "Vercel Blob not configured" },
      { status: 404 }
    );
  }

  const result = await get(pathname, { access: "private" });
  if (!result || result.statusCode !== 200 || !result.stream) {
    return NextResponse.json({ error: "Image not found" }, { status: 404 });
  }

  return new NextResponse(result.stream, {
    status: 200,
    headers: {
      "Content-Type": result.blob.contentType || "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
