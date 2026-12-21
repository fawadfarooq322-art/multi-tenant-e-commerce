"use client";

import Link from "next/link";
import {
  BookmarkCheck,
  LayoutDashboard,
  LogIn,
  Search,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { useSession } from "@/modules/auth/hooks/use-session";

export function Navbar() {
  const { data: session, isLoading } = useSession();
  const user = session?.user;
  const isSeller =
    Boolean(user?.tenants?.length) || user?.roles?.includes("super-admin");

  return (
    <nav className="sticky top-0 z-40 flex h-[76px] items-center justify-between border-b border-[#e7e5dc] bg-[#fbfaf7]/95 font-medium backdrop-blur-xl">
      <Link
        href="/"
        className="flex items-center gap-2.5 pl-5 sm:pl-8"
        aria-label="TenantFlow home"
      >
        <span className="flex size-9 items-center justify-center rounded-xl bg-[#c4f36a] text-[#20211d]">
          <Sparkles className="size-5" />
        </span>
        <span
          className={cn(
            "font-poppins text-2xl font-semibold tracking-tight sm:text-3xl"
          )}
        >
          TenantFlow
        </span>
      </Link>

      <div className="flex items-center gap-1 pr-4 sm:gap-3 sm:pr-6">
        <Link
          href="/#discover"
          className="hidden h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[#5d5f56] hover:bg-[#efeee6] md:inline-flex"
        >
          <Search className="size-4" />
          Browse
        </Link>
        {isLoading ? (
          <Skeleton className="h-10 w-24 rounded-full" />
        ) : user ? (
          <Link
            prefetch
            href={isSeller ? "/admin" : "/library"}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#20211d] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#3b3d34] sm:px-5"
          >
            {isSeller ? (
              <LayoutDashboard className="size-4" />
            ) : (
              <BookmarkCheck className="size-4" />
            )}
            <span>{isSeller ? "Dashboard" : "My library"}</span>
          </Link>
        ) : (
          <Link
            prefetch
            href="/sign-in"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold text-[#4f5049] transition-colors hover:bg-[#efeee6] hover:text-[#20211d] sm:px-5"
          >
            <LogIn className="size-4" />
            Sign in
          </Link>
        )}
      </div>
    </nav>
  );
}
