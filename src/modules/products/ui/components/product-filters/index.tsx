"use client";

import { useProductFilters } from "@/modules/products/hooks/use-product-filters";
import { FilterItem } from "./filter-item";
import { PriceFilter } from "./price-filter";

export function ProductFilters() {
  const [filters, setFilters] = useProductFilters();

  const handleChange = (key: keyof typeof filters, value: unknown) => {
    setFilters({
      ...filters,
      [key]: value,
    });
  };

  return (
    <div className="border rounded-md bg-white">
      <div className="p-4 border-b flex items-center justify-between">
        <p className="font-medium">Filters</p>
        <button
          className="underline cursor-pointer"
          type="button"
          onClick={() => {}}
        >
          Clear
        </button>
      </div>

      <FilterItem title="Price" className="border-b-0">
        <PriceFilter
          minPrice={filters.minPrice}
          maxPrice={filters.maxPrice}
          onMinPriceChange={(value) => handleChange("minPrice", value)}
          onMaxPriceChange={(value) => handleChange("maxPrice", value)}
        />
      </FilterItem>
    </div>
  );
}
