import { Suspense } from "react";
import { PaymentFallback, PaymentCancel } from "@/components/payment/PaymentPages";

export const metadata = { title: "Payment cancelled" };

export default function PaymentCancelPage() {
  return <Suspense fallback={<PaymentFallback />}><PaymentCancel /></Suspense>;
}
