import { caller } from "@/trpc/server";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await caller.auth.session();

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#f7f7f2] lg:grid-cols-[minmax(480px,0.88fr)_1.12fr]">
      <div className="flex min-h-screen w-full items-center justify-center overflow-y-auto px-5 py-8 sm:px-10">
        <div className="w-full max-w-[520px]">{children}</div>
      </div>

      <aside className="relative hidden min-h-screen overflow-hidden bg-[#171812] lg:block">
        <div className="absolute -left-20 top-24 size-72 rounded-full bg-[#c8ff62]/20 blur-[90px]" />
        <div className="absolute -right-24 bottom-10 size-80 rounded-full bg-[#8b7cff]/25 blur-[100px]" />
        <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
          <Link href="/" className="font-poppins text-2xl font-semibold text-white">
            TenantFlow
          </Link>
          <div className="max-w-xl">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.22em] text-[#c8ff62]">
              Built for independent commerce
            </p>
            <p className="font-poppins text-5xl font-semibold leading-[1.02] tracking-[-0.045em] text-white xl:text-6xl">
              Give your digital work a place to grow.
            </p>
            <p className="mt-6 max-w-lg text-lg leading-8 text-[#c0c2b8]">
              Open a storefront, manage products, and reach customers looking
              for useful digital goods.
            </p>
          </div>
          <p className="text-sm text-[#8f9188]">Secure seller onboarding powered by Stripe.</p>
        </div>
      </aside>
    </div>
  );
}
