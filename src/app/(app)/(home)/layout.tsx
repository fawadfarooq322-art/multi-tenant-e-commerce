import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import {
  SearchFilters,
  SearchFiltersSkeleton,
} from "@/components/shared/search-filters";
import { getQueryClient, trpc } from "@/trpc/server";
import { Suspense } from "react";

export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.categories.getMany.queryOptions());

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <Suspense fallback={<SearchFiltersSkeleton />}>
        <SearchFilters />
      </Suspense>

      <main className="flex-1 bg-[#F4F4F0]">{children}</main>
      <Footer />
    </div>
  );
}
