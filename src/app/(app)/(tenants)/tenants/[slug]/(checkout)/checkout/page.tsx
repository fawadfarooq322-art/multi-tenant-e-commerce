import { CheckoutView } from "@/modules/checkout/ui/views/checkout-view";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funroad - Checkout",
};

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function CheckoutPage({ params }: Props) {
  const { slug } = await params;

  return (
    <div className="px-4 lg:px-12 pt-4 lg:pt-16">
      <CheckoutView tenantSlug={slug} />
    </div>
  );
}
