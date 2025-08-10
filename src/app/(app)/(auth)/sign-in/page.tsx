import { SignInView } from "@/modules/auth/ui/views/sign-in-view";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funroad - Login",
};

export const dynamic = "force-dynamic";

export default function SignInPage() {
  return <SignInView />;
}
