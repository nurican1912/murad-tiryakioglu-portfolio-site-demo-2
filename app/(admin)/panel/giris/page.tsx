import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SignInForm } from "@/components/panel/sign-in-form";
import { isPanelConfigured, isSignedIn } from "@/lib/auth/session";

export const metadata: Metadata = {
  title: "Panel girişi",
  robots: { index: false, follow: false },
};

export default async function SignInPage() {
  if (await isSignedIn()) redirect("/panel");
  return <SignInForm configured={isPanelConfigured()} />;
}
