import { Metadata } from "next";
import { BuyerSignUpView } from "@/modules/auth/ui/views/buyer-sign-up-view";

export const metadata: Metadata = {
  title: "Funroad - Create buyer account",
};

export const dynamic = "force-dynamic";

export default function BuyerSignUpPage() {
  return <BuyerSignUpView />;
}
