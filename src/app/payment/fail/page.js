import { Suspense } from "react";
import { PaymentFallback, PaymentFail } from "@/components/payment/PaymentPages";

export const metadata = { title: "Payment failed" };

export default function PaymentFailPage() {
  return <Suspense fallback={<PaymentFallback />}><PaymentFail /></Suspense>;
}
