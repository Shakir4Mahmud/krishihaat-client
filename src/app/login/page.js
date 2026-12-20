import { Suspense } from "react";
import { AuthFallback, LoginForm } from "@/components/auth/AuthForms";

export const metadata = {
  title: "Sign in",
  description: "Sign in to manage your harvest pre-orders, batches, and payments.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <LoginForm />
    </Suspense>
  );
}
