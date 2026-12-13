import type { Metadata } from "next";
import { SignUpPage } from "@/components/sign-up-page";

export const metadata: Metadata = { title: "Sign up · T.A.R.S." };

export default function Page() {
  return <SignUpPage />;
}
