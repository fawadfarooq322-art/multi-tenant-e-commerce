"use client";

import { useProductFilters } from "@/modules/products/hooks/use-product-filters";
import { FilterItem } from "./filter-item";
import { PriceFilter } from "./price-filter";
import { TagsFilter } from "./tags-filter";

export function ProductFilters() {
  const [filters, setFilters] = useProductFilters();

  const hasAnyFilter = Object.values(filters).some((value) => {
    if (typeof value === "string") {
      return value !== "";
    }

    if (Array.isArray(value)) {
      return value.length > 0;
    }

    return value !== null;
  });

  const handleChange = (key: keyof typeof filters, value: unknown) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  const handleClear = () => {
    setFilters({
      minPrice: "",
      maxPrice: "",
      tags: [],
    });
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#e7e5dc] bg-white">
      <div className="flex items-center justify-between border-b border-[#e7e5dc] p-4">
        <p className="text-base font-semibold">Refine your search</p>
        {hasAnyFilter && (
          <button
            className="cursor-pointer text-xs font-semibold text-[#6d6e65] underline underline-offset-4"
            type="button"
            onClick={handleClear}
          >
            Clear
          </button>
        )}
      </div>

      <FilterItem title="Price">
        <PriceFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onMinPriceChange={(value) => handleChange("minPrice", value)}
          onMaxPriceChange={(value) => handleChange("maxPrice", value)}
        />
      </FilterItem>

      <FilterItem title="Tags" className="border-b-0">
        <TagsFilter
          selectedTags={filters.tags ?? []}
          onChange={(value) => handleChange("tags", value)}
        />
      </FilterItem>
    </div>
  );
}
