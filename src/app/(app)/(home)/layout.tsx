import { Navbar } from "@/components/shared/navbar";
import { Footer } from "@/components/shared/footer";
import { SellerCorner } from "@/components/shared/seller-corner";

export default async function HomeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f6f0] text-[#20211d]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <SellerCorner />
    </div>
  );
}
