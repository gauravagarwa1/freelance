import { HomeClient } from "@/components/HomeClient";
import { getCatalogueData } from "@/lib/catalogue-store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { categories } = await getCatalogueData();
  return <HomeClient initialCategories={categories} />;
}
