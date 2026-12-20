import { Suspense } from "react";
import { PaymentFallback, PaymentSuccess } from "@/components/payment/PaymentPages";

export const metadata = { title: "Payment confirmed" };

export default function PaymentSuccessPage() {
  return <Suspense fallback={<PaymentFallback />}><PaymentSuccess /></Suspense>;
}
