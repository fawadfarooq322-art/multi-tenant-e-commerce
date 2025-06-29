"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTRPC } from "@/trpc/client";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ListFilterIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CategoriesSidebar } from "./categories-sidebar";
import { CategoryDropdown } from "./category-dropdown";
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from "next/navigation";

export function CategoriesList() {
  const params = useParams();

  const trpc = useTRPC();
  const { data: categories } = useSuspenseQuery(
    trpc.categories.getMany.queryOptions()
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const viewAllRef = useRef<HTMLDivElement>(null);

  const [visibleCount, setVisibleCount] = useState(0);
  const [isAnyHovered, setIsAnyHovered] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const activeCategory = params.category || "all";

  // Logic to highlight the view all button if the currently selected category isn't visible in the container
  const activeCategoryIndex = categories.findIndex(
    (category) => category.slug === activeCategory
  );
  const isActiveCategoryHidden =
    activeCategoryIndex &&
    activeCategoryIndex >= visibleCount &&
    activeCategoryIndex !== -1;

  useEffect(() => {
    const calculateVisibleCount = () => {
      if (!containerRef.current || !measureRef.current || !viewAllRef.current)
        return;

      const containerWidth = containerRef.current.offsetWidth;
      const viewAllWidth = viewAllRef.current.offsetWidth;
      const availableWidth = containerWidth - viewAllWidth;

      const items = Array.from(measureRef.current.children);
      let totalWidth = 0;
      let visibleCount = 0;

      for (const item of items) {
        const itemWidth = item.getBoundingClientRect().width;
        if (totalWidth + itemWidth > availableWidth) break;

        totalWidth += itemWidth;
        visibleCount++;
      }

      setVisibleCount(visibleCount);
    };

    const resizeObserver = new ResizeObserver(calculateVisibleCount);
    resizeObserver.observe(containerRef.current!);

    return () => {
      resizeObserver.disconnect();
    };
  }, [categories.length]);

  return (
    <>
      <CategoriesSidebar open={isSidebarOpen} onOpenChange={setIsSidebarOpen} />

      <div className="relative w-full">
        {/* Hidden categories to measure the width of the container */}
        <div
          ref={measureRef}
          className="absolute opacity-0 pointer-events-none flex"
          style={{ position: "fixed", top: -9999, left: -9999 }}
        >
          {categories.map((category) => (
            <CategoryDropdown
              key={category.id}
              category={category}
              isActive={activeCategory === category.slug}
              isNavigationHovered={false}
            />
          ))}
        </div>

        {/* Visible categories list */}
        <div
          ref={containerRef}
          className="flex flex-nowrap items-center"
          onMouseEnter={() => setIsAnyHovered(true)}
          onMouseLeave={() => setIsAnyHovered(false)}
        >
          {categories.slice(0, visibleCount).map((category) => (
            <CategoryDropdown
              key={category.id}
              category={category}
              isActive={activeCategory === category.slug}
              isNavigationHovered={isAnyHovered}
            />
          ))}

          {/* View all button */}
          <div ref={viewAllRef} className="shrink-0">
            <Button
              className={cn(
                "h-11 px-4 bg-transparent border-transparent rounded-full hover:bg-white hover:border-primary text-black",
                isActiveCategoryHidden &&
                  !isAnyHovered &&
                  "bg-white border-primary"
              )}
              onClick={() => setIsSidebarOpen(true)}
            >
              View All
              <ListFilterIcon className="ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export function CategoriesListSkeleton() {
  return (
    <div
      className="flex flex-nowrap items-center gap-x-2"
      style={{
        backgroundColor: "#F5F5F5",
      }}
    >
      <div className="flex flex-nowrap items-center gap-x-2 shrink-0">
        {Array.from({ length: 15 }).map((_, index) => (
          <Skeleton
            key={index}
            className="w-24 h-11 rounded-full shrink-0 bg-gray-200/70"
          />
        ))}

        <Skeleton className="w-24 h-11 rounded-full shrink-0 bg-gray-200/70" />
      </div>
    </div>
  );
}
