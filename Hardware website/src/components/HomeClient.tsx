"use client";

import { useState } from "react";
import { TopTicker } from "@/components/TopTicker";
import { Navbar } from "@/components/Navbar";
import { GsapScrollEffects } from "@/components/GsapScrollEffects";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeRibbons } from "@/components/MarqueeRibbons";
import { WhyBuySection } from "@/components/WhyBuySection";
import { ArchitecturalSystemBuilder } from "@/components/ArchitecturalSystemBuilder";
import { CatalogueSection } from "@/components/CatalogueSection";
import { CategoryModal } from "@/components/CategoryModal";
import { AdvantageSection } from "@/components/AdvantageSection";
import { EnquiryBanner } from "@/components/EnquiryBanner";
import { QuoteModal } from "@/components/QuoteModal";
import { FooterSection } from "@/components/FooterSection";
import { FloatingActions } from "@/components/FloatingActions";
import type { HardwareCategory } from "@/data/catalogue";

export function HomeClient({
  initialCategories,
}: {
  initialCategories: HardwareCategory[];
}) {
  const [categories] = useState<HardwareCategory[]>(initialCategories);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("all");
  const [selectedCategoryModal, setSelectedCategoryModal] =
    useState<HardwareCategory | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteSelectedCategories, setQuoteSelectedCategories] = useState<
    string[]
  >([]);

  const openQuoteModal = (categoryTitle?: string) => {
    if (categoryTitle) {
      setQuoteSelectedCategories((prev) =>
        prev.includes(categoryTitle) ? prev : [...prev, categoryTitle]
      );
    }
    setQuoteModalOpen(true);
  };

  const toggleQuoteCategory = (title: string) => {
    setQuoteSelectedCategories((prev) =>
      prev.includes(title) ? prev.filter((c) => c !== title) : [...prev, title]
    );
  };

  const handleMarqueeCategorySelect = (categoryId: string) => {
    const found = categories.find((c) => c.id === categoryId) ?? null;
    if (found) {
      setActiveCategoryFilter(categoryId);
      setSelectedCategoryModal(found);
    } else {
      document
        .getElementById("catalogue")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#172B4E] transition-colors duration-300 dark:bg-[#091326] dark:text-[#F5F7FA]">
      <GsapScrollEffects />
      <TopTicker />
      <Navbar onOpenQuote={() => openQuoteModal()} />

      <main id="main-content">
        <HeroSection onOpenQuote={() => openQuoteModal()} />
        <MarqueeRibbons onSelectCategory={handleMarqueeCategorySelect} />
        <WhyBuySection categoryCount={categories.length} />
        <ArchitecturalSystemBuilder onOpenQuoteWithSpec={openQuoteModal} />
        <CatalogueSection
          categories={categories}
          activeCategory={activeCategoryFilter}
          onSelectCategoryFilter={setActiveCategoryFilter}
          onExploreCategory={(category) => setSelectedCategoryModal(category)}
          onOpenQuote={() => openQuoteModal()}
        />
        <AdvantageSection onOpenQuote={() => openQuoteModal()} />
        <EnquiryBanner onOpenQuote={openQuoteModal} />
      </main>

      <FooterSection
        categories={categories}
        onOpenQuote={() => openQuoteModal()}
      />
      <FloatingActions onOpenQuote={() => openQuoteModal()} />

      <CategoryModal
        category={selectedCategoryModal}
        onClose={() => setSelectedCategoryModal(null)}
        onRequestQuote={(title) => openQuoteModal(title)}
      />

      <QuoteModal
        isOpen={quoteModalOpen}
        categories={categories}
        selectedCategories={quoteSelectedCategories}
        onToggleCategory={toggleQuoteCategory}
        onClose={() => setQuoteModalOpen(false)}
      />
    </div>
  );
}
