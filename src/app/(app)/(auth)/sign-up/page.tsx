import { SignUpView } from "@/modules/auth/ui/views/sign-up-view";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Funroad - Signup",
};

export const dynamic = "force-dynamic";

export default function SignUpPage() {
  return <SignUpView />;
}
