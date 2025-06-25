"use client";

import { Input } from "@/components/ui/input";
import { CustomCategory } from "@/types";
import { ListFilterIcon, SearchIcon } from "lucide-react";
import { useState } from "react";
import { CategoriesSidebar } from "./categories-sidebar";
import { Button } from "@/components/ui/button";

interface SearchInputProps {
  disabled?: boolean;
  categories: CustomCategory[];
}

export function SearchInput({ disabled, categories }: SearchInputProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex items-center gap-x-2 w-full">
      <CategoriesSidebar
        categories={categories}
        open={isSidebarOpen}
        onOpenChange={setIsSidebarOpen}
      />

      <div className="relative w-full">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500" />
        <Input
          disabled={disabled}
          placeholder="Search products"
          className="pl-8"
        />
      </div>

      {/* TODO: Add categories view all button */}
      <Button
        variant={"elevated"}
        className="size-12 shrink-0 flex lg:hidden bg-white border-primary"
        onClick={() => setIsSidebarOpen(true)}
      >
        <ListFilterIcon />
      </Button>

      {/* TODO: Add library button */}
    </div>
  );
}
