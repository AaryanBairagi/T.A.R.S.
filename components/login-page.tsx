import { SignIn } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth-shell";
import { authAppearance } from "@/lib/clerk-appearance";

export function LoginPage() {
  return (
    <AuthShell
      eyebrow="Authenticate"
      title="Welcome back."
      subtitle="Sign in to continue to T.A.R.S."
      switchPrompt="Don't have an account?"
      switchLabel="Sign Up"
      switchHref="/sign-up"
    >
      <SignIn routing="hash" signUpUrl="/sign-up" appearance={authAppearance} />
    </AuthShell>
  );
}
