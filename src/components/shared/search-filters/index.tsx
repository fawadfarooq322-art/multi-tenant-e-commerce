import { SearchInput } from "./search-input";
import { CategoriesList } from "./categories-list";
import { CustomCategory } from "@/types";

interface SearchFiltersProps {
  categories: CustomCategory[];
}

export function SearchFilters({ categories }: SearchFiltersProps) {
  return (
    <div className="px-4 lg:px-12 flex flex-col border-b gap-4 w-full py-8">
      <SearchInput categories={categories} />

      <div className="hidden lg:block">
        <CategoriesList categories={categories} />
      </div>
    </div>
  );
}
