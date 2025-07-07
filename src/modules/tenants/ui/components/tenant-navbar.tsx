"use client";

import { useTRPC } from "@/trpc/client";
import { useQuery } from "@tanstack/react-query";

interface Props {
  slug: string;
}

export function TenantNavbar({ slug }: Props) {
  const trpc = useTRPC();
  const { data: tenant } = useQuery(trpc.tenants.getOne.queryOptions({ slug }));

  return (
    <nav className="h-20 border-b font-medium bg-white">
      <div className="max-w-(--breakpoint-xl) flex justify-between items-center h-full px-4 lg:px-12 mx-auto">
        <p className="text-xl">{tenant?.name}</p>
      </div>
    </nav>
  );
}
