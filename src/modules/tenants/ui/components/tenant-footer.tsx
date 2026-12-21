import Link from "next/link";

export function TenantFooter() {
  return (
    <nav className="border-b font-medium bg-white">
      <div className="max-w-(--breakpoint-xl)  flex gap-x-2 items-center h-full py-5 px-4 lg:px-12 mx-auto">
        <p>Powered by</p>
        <Link
          href={`${process.env.NEXT_PUBLIC_APP_URL!}`}
          className="text-2xl font-semibold font-poppins"
        >
          TenantFlow
        </Link>
      </div>
    </nav>
  );
}
