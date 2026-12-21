import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#e7e5dc] bg-[#fbfaf7]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-sm text-[#77786f] sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#20211d]">TenantFlow</span>
          <span>© {new Date().getFullYear()}</span>
          <span>Made for independent creators.</span>
        </div>
        <Link
          href="/sign-up"
          className="w-fit font-semibold text-[#3f4138] underline-offset-4 hover:underline"
        >
          Open your store
        </Link>
      </div>
    </footer>
  );
}
