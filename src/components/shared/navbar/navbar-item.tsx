import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavbarItemProps {
  href: string;
  children: React.ReactNode;
  isActive?: boolean;
}

export function NavbarItem({ href, children, isActive }: NavbarItemProps) {
  return (
    <Button
      variant={"outline"}
      className={cn(
        "h-10 rounded-full border-transparent bg-transparent px-4 text-sm text-[#62635b] hover:border-transparent hover:bg-[#efeee6] hover:text-[#20211d]",
        isActive && "bg-[#efeee6] font-semibold text-[#20211d] hover:bg-[#efeee6]"
      )}
      asChild
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
