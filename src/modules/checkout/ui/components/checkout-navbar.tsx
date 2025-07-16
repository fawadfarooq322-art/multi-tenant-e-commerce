import { Button } from "@/components/ui/button";
import { getTenantUrl } from "@/modules/tenants/utils";
import Link from "next/link";

interface Props {
  slug: string;
}

export function CheckoutNavbar({ slug }: Props) {
  return (
    <nav className="h-20 border-b font-medium bg-white">
      <div className="max-w-(--breakpoint-xl) flex justify-between items-center h-full px-4 lg:px-12 mx-auto">
        <p className="text-xl">Checkout</p>

        <Button variant={"elevated"} asChild>
          <Link href={`${getTenantUrl(slug)}/checkout`}>Continue Shopping</Link>
        </Button>
      </div>
    </nav>
  );
}
