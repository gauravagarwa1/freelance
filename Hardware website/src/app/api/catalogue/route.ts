import { NextRequest, NextResponse } from "next/server";
import {
  HARDWARE_CATEGORIES,
  type HardwareCategory,
} from "@/data/catalogue";
import {
  getCatalogueData,
  saveCatalogueData,
  slugifyId,
} from "@/lib/catalogue-store";

function isAuthorized(pin: unknown): boolean {
  const expected = process.env.ADMIN_PIN?.trim() || "781008";
  return typeof pin === "string" && pin.trim() === expected;
}

export async function GET() {
  try {
    const data = await getCatalogueData();
    return NextResponse.json(data, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Unable to load catalogue data",
      },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    if (!isAuthorized(body.pin)) {
      return NextResponse.json(
        { error: "Invalid admin passcode. Default passcode is 781008." },
        { status: 401 }
      );
    }

    const action = body.action;
    const { categories } = await getCatalogueData();
    let updated: HardwareCategory[] = [...categories];

    if (action === "verify_pin") {
      return NextResponse.json({ ok: true, categories }, { status: 200 });
    }

    if (action === "add_category") {
      const title = String(body.title ?? "").trim();
      const shortTitle = String(body.shortTitle ?? "").trim() || title;
      const subtitle = String(body.subtitle ?? "").trim();
      const description = String(body.description ?? "").trim();
      const image =
        String(body.image ?? "").trim() || "/images/mortice-handles.jpg";
      const skuCount = String(body.skuCount ?? "").trim() || "20+ SKUs";
      const tagsRaw = String(body.tags ?? "");
      const tags = tagsRaw
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      if (!title || !subtitle) {
        return NextResponse.json(
          { error: "Category title and subtitle are required." },
          { status: 400 }
        );
      }

      const baseId = slugifyId(title) || `category-${Date.now()}`;
      const uniqueId = updated.some((c) => c.id === baseId)
        ? `${baseId}-${Date.now().toString().slice(-4)}`
        : baseId;

      const newCategory: HardwareCategory = {
        id: uniqueId,
        title,
        shortTitle,
        subtitle,
        description:
          description || `${title} stocked for wholesale and retail supply in Ulubari, Guwahati.`,
        image,
        skuCount,
        tags: tags.length > 0 ? tags : ["Ready Stock", "Wholesale & Retail"],
        popularItems: [],
      };

      updated = [...updated, newCategory];
    } else if (action === "delete_category") {
      const categoryId = String(body.categoryId ?? "").trim();
      if (!categoryId) {
        return NextResponse.json(
          { error: "categoryId is required." },
          { status: 400 }
        );
      }
      updated = updated.filter((c) => c.id !== categoryId);
    } else if (action === "add_product") {
      const categoryId = String(body.categoryId ?? "").trim();
      const name = String(body.name ?? "").trim();
      const spec = String(body.spec ?? "").trim();
      const finish = String(body.finish ?? "").trim() || "Standard Finish";
      const supply = String(body.supply ?? "").trim() || "Ready Stock";

      if (!categoryId || !name || !spec) {
        return NextResponse.json(
          { error: "Category, product name, and spec are required." },
          { status: 400 }
        );
      }

      updated = updated.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          popularItems: [
            ...cat.popularItems,
            { name, spec, finish, supply },
          ],
        };
      });
    } else if (action === "delete_product") {
      const categoryId = String(body.categoryId ?? "").trim();
      const productIndex = Number(body.productIndex);
      if (!categoryId || Number.isNaN(productIndex)) {
        return NextResponse.json(
          { error: "categoryId and productIndex are required." },
          { status: 400 }
        );
      }
      updated = updated.map((cat) => {
        if (cat.id !== categoryId) return cat;
        return {
          ...cat,
          popularItems: cat.popularItems.filter((_, idx) => idx !== productIndex),
        };
      });
    } else if (action === "reset_defaults") {
      updated = [...HARDWARE_CATEGORIES];
    } else {
      return NextResponse.json(
        { error: "Unsupported action." },
        { status: 400 }
      );
    }

    const storageMode = await saveCatalogueData(updated);
    return NextResponse.json(
      { ok: true, categories: updated, storageMode },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to update catalogue data",
      },
      { status: 500 }
    );
  }
}
