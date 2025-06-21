import { Category } from "@/payload-types";
import { SearchInput } from "./search-input";
import { CategoriesList } from "./categories-list";

interface SearchFiltersProps {
  categories: Category[];
}

export function SearchFilters({ categories }: SearchFiltersProps) {
  return (
    <div className="px-4 lg:px-12 flex flex-col border-b gap-4 w-full py-8">
      <SearchInput />
      <CategoriesList categories={categories} />
    </div>
  );
}
