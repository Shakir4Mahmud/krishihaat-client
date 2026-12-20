import { Suspense } from "react";
import { AuthFallback, GoogleCallback } from "@/components/auth/AuthForms";

export const metadata = { title: "Google sign-in" };

export default function GoogleCallbackPage() {
  return (
    <Suspense fallback={<AuthFallback />}>
      <GoogleCallback />
    </Suspense>
  );
}
