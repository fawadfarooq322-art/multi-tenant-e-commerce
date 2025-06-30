"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { DEFAULT_BG_COLOR } from "@/constants";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import {
  CategoriesList,
  CategoriesListSkeleton,
} from "../../../modules/categories/ui/components/categories-list";
import { SearchInput } from "./search-input";
import { CategoriesBreadcrumb } from "@/modules/categories/ui/components/categories-breadcrumb";

export function SearchFilters() {
  const trpc = useTRPC();
  const { data: categories } = useSuspenseQuery(
    trpc.categories.getMany.queryOptions()
  );

  const params = useParams();

  const activeCategorySlug = params.category as string | null;
  const activeCategoryData = categories.find(
    (category) => category.slug === activeCategorySlug
  );

  const activeCategoryColor = activeCategoryData?.color || DEFAULT_BG_COLOR;
  const activeCategoryName = activeCategoryData?.name || null;

  const activeSubcategorySlug = params.subcategory;
  const activeSubcategoryData = activeCategoryData?.subcategories.find(
    (subcategory) => subcategory.slug === activeSubcategorySlug
  );

  const activeSubcategoryName = activeSubcategoryData?.name || null;

  return (
    <div
      className="px-4 lg:px-12 flex flex-col border-b gap-4 w-full py-8"
      style={{
        backgroundColor: activeCategoryColor,
      }}
    >
      <SearchInput />

      <div className="hidden lg:block">
        <CategoriesList categories={categories} />
      </div>

      <CategoriesBreadcrumb
        activeCategorySlug={activeCategorySlug}
        activeCategoryName={activeCategoryName}
        activeSubcategoryName={activeSubcategoryName}
      />
    </div>
  );
}

export function SearchFiltersSkeleton() {
  return (
    <div
      className="px-4 lg:px-12 flex flex-col border-b gap-4 w-full py-8"
      style={{
        backgroundColor: DEFAULT_BG_COLOR,
      }}
    >
      <Skeleton className="w-full h-12 bg-gray-200/70" />
      <CategoriesListSkeleton />
    </div>
  );
}
