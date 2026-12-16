import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import Link from "next/link";

interface MobileSidebarProps {
  items: {
    href: string;
    children: React.ReactNode;
  }[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isAuthenticated: boolean;
}

export function MobileSidebar({
  items,
  open,
  onOpenChange,
  isAuthenticated,
}: MobileSidebarProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="p-0">
        <SheetHeader className="p-4 border-b">
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex flex-col h-full pb-2 overflow-y-auto">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="w-full text-left p-4 hover:bg-black hover:text-white flex items-center text-base font-medium"
              onClick={() => onOpenChange(false)}
            >
              {item.children}
            </Link>
          ))}

          <div className="border-t p-3">
            {isAuthenticated ? (
              <Link
                href="/admin"
                className="flex w-full items-center rounded-xl bg-[#20211d] p-4 text-base font-semibold text-white"
                onClick={() => onOpenChange(false)}
              >
                Dashboard
              </Link>
            ) : (
              <Link
                href="/sign-in"
                className="flex w-full items-center rounded-xl p-4 text-base font-medium hover:bg-[#efeee6]"
                onClick={() => onOpenChange(false)}
              >
                Sign in
              </Link>
            )}
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
