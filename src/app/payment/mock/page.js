import { Suspense } from "react";
import { MockCheckout, PaymentFallback } from "@/components/payment/PaymentPages";

export const metadata = { title: "Sandbox checkout" };

export default function MockPaymentPage() {
  return <Suspense fallback={<PaymentFallback />}><MockCheckout /></Suspense>;
}
