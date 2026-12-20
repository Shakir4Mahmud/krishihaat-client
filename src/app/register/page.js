import { Suspense } from "react";
import { AuthFallback, RegisterForm } from "@/components/auth/AuthForms";

export const metadata = {
  title: "Create account",
  description: "Join KrishiHaat to pre-order fresh harvests from verified growers.",
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <RegisterForm />
    </Suspense>
  );
}
