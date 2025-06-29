import { caller } from "@/trpc/server";
import { redirect } from "next/navigation";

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
    <div className="grid grid-cols-1 lg:grid-cols-5">
      <div className="bg-[#F4F4F0] h-screen lg:col-span-3 w-full overflow-y-auto">
        {children}
      </div>

      <div
        className="h-screen hidden lg:block lg:col-span-2 w-full"
        style={{
          backgroundImage: `url(/auth-background-image.png)`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
    </div>
  );
}
