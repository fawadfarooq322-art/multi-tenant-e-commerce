import { SearchInput } from "./search-input";
import {
  CategoriesList,
  CategoriesListSkeleton,
} from "../../../modules/categories/ui/components/categories-list";
import { Suspense } from "react";

export function SearchFilters() {
  return (
    <div
      className="px-4 lg:px-12 flex flex-col border-b gap-4 w-full py-8"
      style={{
        backgroundColor: "#F5F5F5",
      }}
    >
      <SearchInput />

      <div className="hidden lg:block">
        <Suspense fallback={<CategoriesListSkeleton />}>
          <CategoriesList />
        </Suspense>
      </div>
    </div>
  );
}
