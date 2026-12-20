import { Suspense } from "react";
import { AuthFallback, RegisterForm } from "@/components/auth/AuthForms";

export const metadata = { title: "Create account" };

export default function RegisterPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <RegisterForm />
    </Suspense>
  );
}
