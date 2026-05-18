import { Suspense } from "react";
import { LoginForm } from "@/components/auth/login-form";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Sign In",
  description: "Sign in to your Anatu Realty account.",
  path: "/auth/login",
});

export default function LoginPage() {
  return (
    <div className="section-padding flex min-h-[80vh] items-center justify-center pt-32">
      <Suspense>
        <LoginForm />
      </Suspense>
    </div>
  );
}
