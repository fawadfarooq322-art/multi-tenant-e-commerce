"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { getTenantUrl } from "../../utils";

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
      </div>
    </nav>
  );
}

export function TenantNavbarSkeleton() {
  return (
    <nav className="h-20 border-b font-medium bg-white">
      <div className="max-w-(--breakpoint-xl) flex justify-between items-center h-full px-4 lg:px-12 mx-auto">
        <div />

        {/* TODO: Add skeleton for checkout button */}
      </div>
    </nav>
  );
}
