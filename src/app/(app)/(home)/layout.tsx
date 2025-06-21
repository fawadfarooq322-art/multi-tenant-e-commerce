import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { SearchFilters } from "@/components/shared/search-filters";
import configPromise from "@/payload.config";
import { getPayload } from "payload";
import { Category } from "@/payload-types";

export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const payload = await getPayload({
    config: configPromise,
  });

  const categories = await payload.find({
    collection: "categories",
    depth: 1,
    where: {
      parent: {
        exists: false,
      },
    },
    pagination: false,
  });

  const formattedCategories = categories.docs.map((category) => ({
    ...category,
    subcategories: (category.subcategories?.docs ?? []).map((subcategory) => {
      return {
        ...(subcategory as Category),
        subcategories: undefined,
      };
    }),
  }));

  console.log("formattedCategories", formattedCategories);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <SearchFilters categories={categories.docs} />
      <main className="flex-1 bg-[#F4F4F0]">{children}</main>
      <Footer />
    </div>
  );
}
