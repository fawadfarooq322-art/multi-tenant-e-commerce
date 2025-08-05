"use client";

import { ReviewFormSkeleton } from "@/modules/reviews/ui/components/review-form";
import { ReviewSidebar } from "@/modules/reviews/ui/components/review-sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useTRPC } from "@/trpc/client";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeftIcon } from "lucide-react";

import Link from "next/link";
import { Suspense } from "react";

interface Props {
  productId: string;
}

export function ProductView({ productId }: Props) {
  const trpc = useTRPC();
  const { data: product } = useSuspenseQuery(
    trpc.library.getOne.queryOptions({
      productId,
    })
  );

  return (
    <div className="min-h-screen bg-white">
      <nav className="p-4 bg-[#F4F4F0] w-full border-b">
        <Link href={"/library"} className="flex items-center gap-2">
          <ArrowLeftIcon className="size-4" />
          <span className="font-medium">Back to Library</span>
        </Link>
      </nav>

      <header className="py-8 bg-[#F4F4F0] border-b">
        <div className="max-w-(--breakpoint-xl) mx-auto px-4 lg:px-12 flex flex-col gap-y-4">
          <h1 className="text-[40px] font-medium">{product.name}</h1>
        </div>
      </header>

      <section className="py-10 px-4 lg:px-12 max-w-(--breakpoint-xl) mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 lg:gap-16">
          <div className="lg:col-span-2">
            <div className="p-4 bg-white rounded-md border gap-4">
              <Suspense fallback={<ReviewFormSkeleton />}>
                <ReviewSidebar productId={productId} />
              </Suspense>
            </div>
          </div>

          <div className="lg:col-span-5">
            {product.content && <RichText data={product.content} />}
          </div>
        </div>
      </section>
    </div>
  );
}

export function ProductViewSkeleton() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar Skeleton */}
      <nav className="p-4 bg-[#F4F4F0] w-full border-b">
        <div className="flex items-center gap-2">
          <Skeleton className="size-4" />
          <Skeleton className="h-4 w-32" />
        </div>
      </nav>

      {/* Header Skeleton */}
      <header className="py-8 bg-[#F4F4F0] border-b">
        <div className="max-w-(--breakpoint-xl) mx-auto px-4 lg:px-12 flex flex-col gap-y-4">
          <Skeleton className="h-12 w-3/4 lg:w-1/2" />
        </div>
      </header>

      {/* Main Content Skeleton */}
      <section className="py-10 px-4 lg:px-12 max-w-(--breakpoint-xl) mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4 lg:gap-16">
          {/* Left Sidebar - Review Form Skeleton */}
          <div className="lg:col-span-2">
            <div className="p-4 bg-white rounded-md border gap-4">
              <ReviewFormSkeleton />
            </div>
          </div>

          {/* Right Content - Rich Text Content Skeleton */}
          <div className="lg:col-span-5">
            <div className="space-y-6">
              {/* First paragraph */}
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>

              {/* Second paragraph */}
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-2/3" />
              </div>

              {/* Third paragraph */}
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-1/2" />
              </div>

              {/* Heading skeleton */}
              <Skeleton className="h-6 w-1/3 mt-8" />

              {/* Fourth paragraph */}
              <div className="space-y-3">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-5/6" />
              </div>

              {/* List items skeleton */}
              <div className="space-y-2 mt-6">
                <div className="flex items-start gap-2">
                  <Skeleton className="size-2 rounded-full mt-2" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
                <div className="flex items-start gap-2">
                  <Skeleton className="size-2 rounded-full mt-2" />
                  <Skeleton className="h-4 w-4/5" />
                </div>
                <div className="flex items-start gap-2">
                  <Skeleton className="size-2 rounded-full mt-2" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              </div>

              {/* Final paragraph */}
              <div className="space-y-3 mt-6">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/5" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
