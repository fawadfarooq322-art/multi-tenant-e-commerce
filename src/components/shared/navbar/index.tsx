"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { NavbarItem } from "./navbar-item";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { MobileSidebar } from "./mobile-sidebar";
import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { useSession } from "@/modules/auth/hooks/use-session";

const navbarItems = [
  {
    href: "/",
    children: "Home",
  },
  {
    href: "/about",
    children: "About",
  },
  {
    href: "/features",
    children: "Features",
  },
  {
    href: "/pricing",
    children: "Pricing",
  },
  {
    href: "/contact",
    children: "Contact",
  },
];

export function Navbar() {
  const pathname = usePathname();

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const { data: session, isLoading } = useSession();

  return (
    <>
      <MobileSidebar
        items={navbarItems}
        open={isMobileSidebarOpen}
        onOpenChange={setIsMobileSidebarOpen}
      />

      <nav className="h-20 bg-white flex justify-between font-medium border-b">
        <div className="flex items-center gap-x-4">
          <Link href="/" className="pl-6">
            <span className={cn("text-5xl font-semibold font-poppins")}>
              Funroad
            </span>
          </Link>
        </div>

        <div className="hidden lg:flex items-center gap-x-4">
          {navbarItems.map((item) => (
            <NavbarItem
              key={item.href}
              href={item.href}
              isActive={pathname === item.href}
            >
              {item.children}
            </NavbarItem>
          ))}
        </div>

        {isLoading ? (
          <div className="hidden lg:flex">
            <Skeleton className="h-full w-32 border-l border-r-0 border-t-0 border-b-0 rounded-none" />
            <Skeleton className="h-full w-32 border-l border-r-0 border-t-0 border-b-0 rounded-none" />
          </div>
        ) : session?.user ? (
          <div className="hidden lg:flex">
            <Link
              prefetch
              href="/admin"
              className="border-l border-r-0 border-t-0 border-b-0 rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg px-12 h-full flex items-center justify-center"
            >
              Dashboard
            </Link>
          </div>
        ) : (
          <div className="hidden lg:flex">
            <Link
              prefetch
              href="/sign-in"
              className="border-l border-r-0 border-t-0 border-b-0 rounded-none bg-white hover:bg-pink-400 transition-colors text-lg px-12 h-full flex items-center justify-center"
            >
              Login
            </Link>

            <Link
              prefetch
              href="/sign-up"
              className="border-l border-r-0 border-t-0 border-b-0 rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg px-12 h-full flex items-center justify-center"
            >
              Start selling
            </Link>
          </div>
        )}

        <div className="flex items-center justify-center lg:hidden">
          <Button
            variant={"ghost"}
            className="size-12 bg-white border-transparent"
            onClick={() => setIsMobileSidebarOpen(true)}
          >
            <MenuIcon />
          </Button>
        </div>
      </nav>
    </>
  );
}
