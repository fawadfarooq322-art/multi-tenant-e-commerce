"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { getTenantUrl } from "../../utils";

const CheckoutButton = dynamic(
  () =>
    import("@/modules/checkout/ui/components/checkout-button").then(
      (mod) => mod.CheckoutButton
    ),
  {
    ssr: false,
    loading: () => <Skeleton className="w-12 h-12" />,
  }
);

interface Props {
  slug: string;
}

export function TenantNavbar({ slug }: Props) {
  const trpc = useTRPC();
  const { data: tenant } = useQuery(trpc.tenants.getOne.queryOptions({ slug }));

  return (
    <nav className="h-20 border-b font-medium bg-white">
      <div className="max-w-(--breakpoint-xl) flex justify-between items-center h-full px-4 lg:px-12 mx-auto">
        <Link href={getTenantUrl(slug)} className="flex items-center gap-2">
          {tenant?.image?.url && (
            <Image
              src={tenant?.image.url}
              alt={tenant?.name ?? ""}
              width={32}
              height={32}
              className="rounded-full shrink-0 size-8 border"
            />
          )}
          <p className="text-xl">{tenant?.name}</p>
        </Link>

        <CheckoutButton tenantSlug={slug} hideIfEmpty />
      </div>
    </nav>
  );
}

export function TenantNavbarSkeleton() {
  return (
    <nav className="h-20 border-b font-medium bg-white">
      <div className="max-w-(--breakpoint-xl) flex justify-between items-center h-full px-4 lg:px-12 mx-auto">
        <div />
        <Skeleton className="w-12 h-12" />
      </div>
    </nav>
  );
}
