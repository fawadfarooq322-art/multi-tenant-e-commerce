import { CheckoutNavbar } from "@/modules/checkout/ui/components/checkout-navbar";
import { TenantFooter } from "@/modules/tenants/ui/components/tenant-footer";

interface Props {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
}

export default async function CheckoutLayout({ children, params }: Props) {
  const { slug } = await params;

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F4F0]">
      <CheckoutNavbar slug={slug} />

      <main className="flex-1">
        <div className="max-w-(--breakpoint-xl) mx-auto">{children}</div>
      </main>

      <TenantFooter />
    </div>
  );
}
