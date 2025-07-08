import { TenantFooter } from "@/modules/tenants/ui/components/tenant-footer";
import {
  TenantNavbar,
  TenantNavbarSkeleton,
} from "@/modules/tenants/ui/components/tenant-navbar";
import { getQueryClient, trpc } from "@/trpc/server";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { Suspense } from "react";

interface Props {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export default async function TenantHomeLayout({ children, params }: Props) {
  const { slug } = await params;

  const queryClient = getQueryClient();
  void queryClient.prefetchQuery(trpc.tenants.getOne.queryOptions({ slug }));

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="min-h-screen flex flex-col bg-[#F4F4F0]">
        <Suspense fallback={<TenantNavbarSkeleton />}>
          <TenantNavbar slug={slug} />
        </Suspense>

        <main className="flex-1">
          <div className="max-w-(--breakpoint-xl) mx-auto">{children}</div>
        </main>

        <TenantFooter />
      </div>
    </HydrationBoundary>
  );
}
