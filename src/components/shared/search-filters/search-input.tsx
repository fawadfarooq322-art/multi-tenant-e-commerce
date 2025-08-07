"use client";

import { Input } from "@/components/ui/input";
import { BookmarkCheckIcon, ListFilterIcon, SearchIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { CategoriesSidebar } from "../../../modules/categories/ui/components/categories-sidebar";
import { Button } from "@/components/ui/button";
import { useSession } from "@/modules/auth/hooks/use-session";
import Link from "next/link";
import { useProductFilters } from "@/modules/products/hooks/use-product-filters";

interface SearchInputProps {
  disabled?: boolean;
}

export function SearchInput({ disabled }: SearchInputProps) {
  const [filters, setFilters] = useProductFilters();
  const [searchValue, setSearchValue] = useState(filters.search);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const { data: session } = useSession();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setFilters({ ...filters, search: searchValue });
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchValue, filters, setFilters]);

  return (
    <div className="flex items-center gap-x-2 w-full">
      <CategoriesSidebar open={isSidebarOpen} onOpenChange={setIsSidebarOpen} />

      <div className="relative w-full">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-neutral-500 z-50" />
        <Input
          disabled={disabled}
          placeholder="Search products"
          className="pl-8"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
        />
      </div>

      <Button
        variant={"elevated"}
        className="size-12 shrink-0 flex lg:hidden bg-white border-primary"
        onClick={() => setIsSidebarOpen(true)}
      >
        <ListFilterIcon />
      </Button>

      {session?.user && (
        <Button variant={"elevated"} asChild>
          <Link href="/library">
            <BookmarkCheckIcon />
            Library
          </Link>
        </Button>
      )}
    </div>
  );
}
