import { SignupForm } from "@/components/auth/signup-form";
import { createMetadata } from "@/lib/metadata";
import { SITE_NAME } from "@/lib/constants";

export const metadata = createMetadata({
  title: "Create Account",
  description: `Create your ${SITE_NAME} account.`,
  path: "/auth/signup",
});

export default function SignupPage() {
  return (
    <div className="section-padding flex min-h-[80vh] items-center justify-center pt-32">
      <SignupForm />
    </div>
  );
}
