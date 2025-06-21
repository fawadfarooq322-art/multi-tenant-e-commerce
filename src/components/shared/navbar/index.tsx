"use client";

import { Poppins } from "next/font/google";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { NavbarItem } from "./navbar-item";
import { Button } from "@/components/ui/button";
import { MobileSidebar } from "./mobile-sidebar";
import { useState } from "react";
import { MenuIcon } from "lucide-react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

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
            <span className={cn("text-5xl font-semibold", poppins.className)}>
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

        <div className="hidden lg:flex">
          <Button
            variant={"secondary"}
            className="border-l border-r-0 border-t-0 border-b-0 rounded-none bg-white hover:bg-pink-400 transition-colors text-lg px-12 h-full"
          >
            <Link href="/sign-in">Login</Link>
          </Button>

          <Button className="border-l border-r-0 border-t-0 border-b-0 rounded-none bg-black text-white hover:bg-pink-400 hover:text-black transition-colors text-lg px-12 h-full">
            <Link href="/sign-up">Start selling</Link>
          </Button>
        </div>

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
