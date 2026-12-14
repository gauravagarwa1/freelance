"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  FolderPlus,
  Lock,
  PackagePlus,
  RotateCcw,
  Trash2,
  Upload,
} from "lucide-react";
import type { HardwareCategory } from "@/data/catalogue";
import type { StorageMode } from "@/lib/catalogue-store";
import { ThemeToggle } from "@/components/ThemeToggle";

const PRESET_IMAGES = [
  { label: "Window Frames", value: "/images/window-frames.jpg" },
  { label: "False Ceiling", value: "/images/false-ceiling.jpg" },
  { label: "Mortice Handles", value: "/images/mortice-handles.jpg" },
  { label: "Soft-Close Channels", value: "/images/soft-close-channels.jpg" },
  { label: "Hydraulic Hinges", value: "/images/hydraulic-hinges.jpg" },
  { label: "Kitchen Fittings", value: "/images/kitchen-fittings.jpg" },
  { label: "Aluminium Profiles", value: "/images/aluminium-profiles.jpg" },
  { label: "Plumbing & Sanitary", value: "/images/plumbing-sanitary.jpg" },
  { label: "Power Tools & Fasteners", value: "/images/power-tools-fasteners.jpg" },
  { label: "Paints & Sealants", value: "/images/paints-sealants.jpg" },
];

export default function AdminCataloguePage() {
  const [pin, setPin] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [categories, setCategories] = useState<HardwareCategory[]>([]);
  const [storageMode, setStorageMode] = useState<StorageMode>("local-json");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "error";
    text: string;
  } | null>(null);

  // Add Category Form
  const [catTitle, setCatTitle] = useState("");
  const [catShortTitle, setCatShortTitle] = useState("");
  const [catSubtitle, setCatSubtitle] = useState("");
  const [catDescription, setCatDescription] = useState("");
  const [catSkuCount, setCatSkuCount] = useState("25+ SKUs");
  const [catTags, setCatTags] = useState("Ready Stock, Wholesale & Retail");
  const [catImage, setCatImage] = useState(PRESET_IMAGES[0].value);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Add Product Form
  const [prodCategoryId, setProdCategoryId] = useState("");
  const [prodName, setProdName] = useState("");
  const [prodSpec, setProdSpec] = useState("");
  const [prodFinish, setProdFinish] = useState("");
  const [prodSupply, setProdSupply] = useState("Box & Retail");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch("/api/catalogue", { cache: "no-store" });
        const data = await res.json();
        if (Array.isArray(data.categories)) {
          setCategories(data.categories);
          setStorageMode(data.storageMode ?? "local-json");
          if (data.categories[0]) {
            setProdCategoryId(data.categories[0].id);
          }
        }
      } catch {
        setFeedback({ type: "error", text: "Unable to load current catalogue." });
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const callMutation = async (payload: Record<string, unknown>, successText: string) => {
    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/catalogue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, pin }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({
          type: "error",
          text: data.error || "Action failed.",
        });
        return false;
      }
      setCategories(data.categories);
      if (data.storageMode) setStorageMode(data.storageMode);
      if (
        data.categories.length > 0 &&
        !data.categories.some((c: HardwareCategory) => c.id === prodCategoryId)
      ) {
        setProdCategoryId(data.categories[0].id);
      }
      setFeedback({ type: "ok", text: successText });
      return true;
    } catch {
      setFeedback({ type: "error", text: "Network error while saving." });
      return false;
    } finally {
      setSaving(false);
    }
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await callMutation(
      { action: "verify_pin" },
      "Admin catalogue manager unlocked."
    );
    if (ok) setUnlocked(true);
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await callMutation(
      {
        action: "add_category",
        title: catTitle,
        shortTitle: catShortTitle,
        subtitle: catSubtitle,
        description: catDescription,
        skuCount: catSkuCount,
        tags: catTags,
        image: catImage,
      },
      `Added category "${catTitle}".`
    );
    if (ok) {
      setCatTitle("");
      setCatShortTitle("");
      setCatSubtitle("");
      setCatDescription("");
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await callMutation(
      {
        action: "add_product",
        categoryId: prodCategoryId,
        name: prodName,
        spec: prodSpec,
        finish: prodFinish,
        supply: prodSupply,
      },
      `Added product "${prodName}".`
    );
    if (ok) {
      setProdName("");
      setProdSpec("");
      setProdFinish("");
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("pin", pin);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setFeedback({
          type: "error",
          text: data.error || "Unable to upload image.",
        });
        return;
      }
      setCatImage(data.url);
      setFeedback({ type: "ok", text: "Image uploaded and selected." });
    } catch {
      setFeedback({ type: "error", text: "Error uploading image." });
    } finally {
      setUploadingImage(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#172B4E] transition-colors duration-300 dark:bg-[#091326] dark:text-[#F5F7FA]">
      {/* Header */}
      <header className="border-b border-[#172B4E]/12 bg-white/95 backdrop-blur-md dark:border-[#D6AF38]/20 dark:bg-[#091326]/95">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-7">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-white p-1 shadow-sm ring-1 ring-[#172B4E]/10">
              <Image
                src="/images/agarwal-logo-mark.png"
                alt="Agarwal Hardware Logo"
                width={40}
                height={45}
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <h1 className="font-display text-xl font-semibold text-[#172B4E] dark:text-white">
                Catalogue &amp; Product Manager
              </h1>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#52606D] dark:text-[#94A3B8]">
                Agarwal Hardware · Ulubari, Guwahati
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <ThemeToggle compact />
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] ${
                storageMode === "vercel-blob"
                  ? "border-[#2E6B4E]/30 bg-[#E3EFE8] text-[#1F5139]"
                  : storageMode === "readonly-fallback"
                  ? "border-amber-300 bg-amber-50 text-amber-900"
                  : "border-[#172B4E]/15 bg-[#EDF1F6] text-[#172B4E]"
              }`}
            >
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {storageMode === "vercel-blob"
                  ? "Vercel Blob Connected"
                  : storageMode === "readonly-fallback"
                  ? "Connect Vercel Blob in Storage Tab"
                  : "Local File Storage"}
              </span>
            </span>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#172B4E]/20 bg-white px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#172B4E] transition-colors hover:border-[#D6AF38] hover:bg-[#172B4E] hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Live Site</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1240px] px-5 py-10 sm:px-7">
        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-6 flex items-center gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium ${
              feedback.type === "ok"
                ? "border-[#2E6B4E]/25 bg-[#E3EFE8] text-[#1F5139]"
                : "border-red-200 bg-red-50 text-red-700"
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{feedback.text}</span>
          </div>
        )}

        {!unlocked ? (
          <div className="mx-auto max-w-[440px] rounded-[24px] border border-[#172B4E]/12 bg-white p-8 shadow-sm dark:border-[#D6AF38]/25 dark:bg-[#0F1E3A]">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EDF1F6] text-[#172B4E] dark:bg-[#16294C] dark:text-[#D6AF38]">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-medium text-[#172B4E] dark:text-white">
              Store Admin Unlock
            </h2>
            <p className="mt-1.5 text-sm text-[#52606D] dark:text-[#94A3B8]">
              Enter your store passcode to add or remove hardware categories and
              products. (Default passcode: <code className="font-mono font-semibold text-[#172B4E] dark:text-[#D6AF38]">781008</code>)
            </p>

            <form onSubmit={handleUnlock} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-pin"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#172B4E] dark:text-[#FAF3DB]"
                >
                  Admin Passcode
                </label>
                <input
                  id="admin-pin"
                  name="pin"
                  type="password"
                  autoComplete="off"
                  required
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Enter passcode…"
                  className="mt-1.5 w-full rounded-xl border border-[#172B4E]/18 bg-[#F7F8FA] px-4 py-3 font-mono text-sm text-[#172B4E] focus:border-[#D6AF38] focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#16294C] dark:text-white dark:focus:bg-[#1B325B]"
                />
              </div>

              <button
                type="submit"
                disabled={saving}
                className="w-full cursor-pointer rounded-full bg-[#172B4E] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E] disabled:opacity-60 dark:bg-[#D6AF38] dark:text-[#091326] dark:hover:bg-white"
              >
                {saving ? "Verifying…" : "Unlock Catalogue Manager"}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-10">
            {/* Top 2-Column Add Forms */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Add Category */}
              <section className="rounded-[24px] border border-[#172B4E]/12 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#FAF3DB] text-[#9C7614]">
                    <FolderPlus className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#172B4E]">
                      Add Hardware Category
                    </h2>
                    <p className="text-xs text-[#52606D]">
                      Creates a new filter pill and showcase card on your site
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAddCategory} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cat-title"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                      >
                        Category Title *
                      </label>
                      <input
                        id="cat-title"
                        type="text"
                        required
                        value={catTitle}
                        onChange={(e) => setCatTitle(e.target.value)}
                        placeholder="e.g. Glass & Spider Fittings…"
                        className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cat-short"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                      >
                        Short Filter Label
                      </label>
                      <input
                        id="cat-short"
                        type="text"
                        value={catShortTitle}
                        onChange={(e) => setCatShortTitle(e.target.value)}
                        placeholder="e.g. Glass Fittings…"
                        className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cat-subtitle"
                      className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                    >
                      Subtitle / Highlights *
                    </label>
                    <input
                      id="cat-subtitle"
                      type="text"
                      required
                      value={catSubtitle}
                      onChange={(e) => setCatSubtitle(e.target.value)}
                      placeholder="e.g. Patch fittings, floor springs, spider clamps…"
                      className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cat-desc"
                      className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                    >
                      Description
                    </label>
                    <textarea
                      id="cat-desc"
                      rows={2}
                      value={catDescription}
                      onChange={(e) => setCatDescription(e.target.value)}
                      placeholder="Brief overview for contractors and homeowners…"
                      className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cat-sku"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                      >
                        SKU Badge
                      </label>
                      <input
                        id="cat-sku"
                        type="text"
                        value={catSkuCount}
                        onChange={(e) => setCatSkuCount(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="cat-image"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                      >
                        Preset Image
                      </label>
                      <select
                        id="cat-image"
                        value={
                          PRESET_IMAGES.some((p) => p.value === catImage)
                            ? catImage
                            : ""
                        }
                        onChange={(e) => {
                          if (e.target.value) setCatImage(e.target.value);
                        }}
                        className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                      >
                        {!PRESET_IMAGES.some((p) => p.value === catImage) && (
                          <option value="">Uploaded Custom Image</option>
                        )}
                        {PRESET_IMAGES.map((img) => (
                          <option key={img.value} value={img.value}>
                            {img.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-[#172B4E]/20 bg-[#F7F8FA] p-3">
                    <div className="flex items-center gap-3">
                      <Image
                        src={catImage}
                        alt="Category preview"
                        width={44}
                        height={44}
                        className="h-11 w-11 rounded-lg border border-[#172B4E]/15 object-cover"
                      />
                      <span className="text-xs text-[#52606D]">
                        Upload your own product photo (stored in Vercel Blob)
                      </span>
                    </div>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#172B4E]/20 bg-white px-3.5 py-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#172B4E] hover:border-[#D6AF38]">
                      <Upload className="h-3.5 w-3.5 text-[#9C7614]" aria-hidden="true" />
                      <span>{uploadingImage ? "Uploading…" : "Upload Photo"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        disabled={uploadingImage}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor="cat-tags"
                      className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                    >
                      Tags (comma-separated)
                    </label>
                    <input
                      id="cat-tags"
                      type="text"
                      value={catTags}
                      onChange={(e) => setCatTags(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full cursor-pointer rounded-full bg-[#172B4E] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D6AF38] hover:text-[#172B4E] disabled:opacity-60"
                  >
                    {saving ? "Saving…" : "Add Category to Catalogue"}
                  </button>
                </form>
              </section>

              {/* Add Product to Category */}
              <section className="rounded-[24px] border border-[#172B4E]/12 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#E3EFE8] text-[#2E6B4E]">
                    <PackagePlus className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-medium text-[#172B4E]">
                      Add Product to Category
                    </h2>
                    <p className="text-xs text-[#52606D]">
                      Appears inside the category quick-view modal &amp; search
                    </p>
                  </div>
                </div>

                <form onSubmit={handleAddProduct} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="prod-cat"
                      className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                    >
                      Select Category *
                    </label>
                    <select
                      id="prod-cat"
                      required
                      value={prodCategoryId}
                      onChange={(e) => setProdCategoryId(e.target.value)}
                      className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                    >
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="prod-name"
                      className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                    >
                      Product Name *
                    </label>
                    <input
                      id="prod-name"
                      type="text"
                      required
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      placeholder="e.g. Heavy-Duty Floor Spring 120 kg…"
                      className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="prod-spec"
                      className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                    >
                      Size / Specification *
                    </label>
                    <input
                      id="prod-spec"
                      type="text"
                      required
                      value={prodSpec}
                      onChange={(e) => setProdSpec(e.target.value)}
                      placeholder="e.g. 12mm glass · Double cylinder…"
                      className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="prod-finish"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                      >
                        Finish
                      </label>
                      <input
                        id="prod-finish"
                        type="text"
                        value={prodFinish}
                        onChange={(e) => setProdFinish(e.target.value)}
                        placeholder="e.g. Satin SS / Matte Black…"
                        className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="prod-supply"
                        className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52606D]"
                      >
                        Supply Option
                      </label>
                      <input
                        id="prod-supply"
                        type="text"
                        value={prodSupply}
                        onChange={(e) => setProdSupply(e.target.value)}
                        className="mt-1 w-full rounded-xl border border-[#172B4E]/15 bg-[#F7F8FA] px-3.5 py-2.5 text-sm focus:border-[#D6AF38] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={saving || categories.length === 0}
                    className="w-full cursor-pointer rounded-full bg-[#D6AF38] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#172B4E] transition-colors hover:bg-[#172B4E] hover:text-white disabled:opacity-60"
                  >
                    {saving ? "Saving…" : "Add Product Item"}
                  </button>
                </form>
              </section>
            </div>

            {/* Existing Catalogue Management */}
            <section className="rounded-[24px] border border-[#172B4E]/12 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#172B4E]/10 pb-5">
                <div>
                  <h2 className="font-display text-2xl font-medium text-[#172B4E]">
                    Active Categories &amp; Products ({categories.length})
                  </h2>
                  <p className="text-xs text-[#52606D]">
                    Remove any discontinued item or entire category in one click.
                  </p>
                </div>

                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    callMutation(
                      { action: "reset_defaults" },
                      "Restored default 8 hardware categories."
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#172B4E]/20 px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52606D] hover:border-[#172B4E] hover:text-[#172B4E]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              {loading ? (
                <p className="py-10 text-center text-sm text-[#52606D]">
                  Loading catalogue…
                </p>
              ) : (
                <div className="mt-6 space-y-5">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="rounded-2xl border border-[#172B4E]/12 bg-[#F7F8FA] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <Image
                            src={cat.image}
                            alt={cat.title}
                            width={56}
                            height={56}
                            className="h-14 w-14 rounded-xl border border-[#172B4E]/12 object-cover"
                          />
                          <div>
                            <h3 className="font-display text-xl font-medium text-[#172B4E]">
                              {cat.title}
                            </h3>
                            <p className="text-xs text-[#52606D]">
                              {cat.subtitle} ·{" "}
                              <span className="font-mono font-semibold text-[#9C7614]">
                                {cat.skuCount}
                              </span>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={saving}
                          onClick={() =>
                            callMutation(
                              { action: "delete_category", categoryId: cat.id },
                              `Removed category "${cat.title}".`
                            )
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-red-200 bg-white px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-red-700 transition-colors hover:bg-red-600 hover:text-white"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Remove Category</span>
                        </button>
                      </div>

                      {/* Products inside Category */}
                      <div className="mt-4 space-y-2">
                        {cat.popularItems.length === 0 ? (
                          <p className="rounded-xl border border-dashed border-[#172B4E]/15 bg-white px-4 py-3 text-xs text-[#52606D]">
                            No specific items listed yet — use &ldquo;Add Product to Category&rdquo; above.
                          </p>
                        ) : (
                          cat.popularItems.map((item, idx) => (
                            <div
                              key={`${item.name}-${idx}`}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#172B4E]/10 bg-white px-4 py-3"
                            >
                              <div>
                                <p className="text-sm font-semibold text-[#172B4E]">
                                  {item.name}
                                </p>
                                <p className="font-mono text-[11px] text-[#52606D]">
                                  {item.spec} · {item.finish} · {item.supply}
                                </p>
                              </div>
                              <button
                                type="button"
                                disabled={saving}
                                onClick={() =>
                                  callMutation(
                                    {
                                      action: "delete_product",
                                      categoryId: cat.id,
                                      productIndex: idx,
                                    },
                                    `Removed product "${item.name}".`
                                  )
                                }
                                aria-label={`Remove ${item.name}`}
                                className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] text-red-700 hover:bg-red-600 hover:text-white"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
