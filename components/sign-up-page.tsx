import { SignUp } from "@clerk/nextjs";
import { AuthShell } from "@/components/auth-shell";
import { authAppearance } from "@/lib/clerk-appearance";

export function SignUpPage() {
  return (
    <AuthShell
      eyebrow="Register"
      title="Create your account."
      subtitle="Join T.A.R.S. — Tenant Aware Retrieval System."
      switchPrompt="Already have an account?"
      switchLabel="Login"
      switchHref="/login"
    >
      <SignUp routing="hash" signInUrl="/login" appearance={authAppearance} />
    </AuthShell>
  );
}
