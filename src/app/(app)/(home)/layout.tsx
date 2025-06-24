import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { SearchFilters } from "@/components/shared/search-filters";
import configPromise from "@/payload.config";
import { getPayload } from "payload";
import { CustomCategory } from "@/types";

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
    sort: "name",
  });

  const formattedCategories: CustomCategory[] = categories.docs.map(
    (category) => ({
      ...category,
      subcategories: (category.subcategories?.docs ?? []).map((subcategory) => {
        return {
          ...(subcategory as CustomCategory),
          subcategories: undefined,
        };
      }),
    })
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <SearchFilters categories={formattedCategories} />
      <main className="flex-1 bg-[#F4F4F0]">{children}</main>
      <Footer />
    </div>
  );
}
