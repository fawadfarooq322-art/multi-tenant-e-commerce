"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SORT_OPTIONS } from "../../constants";
import { useProductSortOptions } from "../../hooks/use-product-sort";

export function ProductSort() {
  const [sortOptions, setSortOptions] = useProductSortOptions();

  return (
    <div className="flex items-center gap-2">
      {SORT_OPTIONS.map((option) => (
        <Button
          key={option.value}
          size={"sm"}
          className={cn(
            "rounded-full bg-white hover:bg-white",
            sortOptions.sort !== option.value &&
              "bg-transparent border-transparent hover:border-border hover:bg-transparent"
          )}
          variant={"secondary"}
          onClick={() => {
            setSortOptions({ sort: option.value });
          }}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
