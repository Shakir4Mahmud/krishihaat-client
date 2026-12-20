import Link from "next/link";
import { ArrowRight, Clock3, CreditCard, RotateCcw, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Payment help",
  description: "How KrishiHaat handles checkout confirmation, failed payments, and refunds.",
};

const notes = [
  {
    icon: Clock3,
    title: "Confirmation is still pending",
    text: "If the gateway has charged you but the order is not shown yet, wait a few minutes and refresh My orders. The callback may still be arriving.",
  },
  {
    icon: CreditCard,
    title: "Payment failed or cancelled",
    text: "No stock is reserved when a payment fails or is cancelled. Return to the batch and place a fresh pre-order whenever you are ready.",
  },
  {
    icon: RotateCcw,
    title: "Refund pending",
    text: "If a valid payment arrives after the harvest sells out, the order is cancelled and marked refund_pending. The payment record is kept so the refund can be traced.",
  },
];

export default function PaymentHelpPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:px-8 lg:py-20">
      <p className="eyebrow">Payment help</p>
      <h1 className="mt-3 font-display text-4xl leading-tight text-forest">
        Clear answers after checkout
      </h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        KrishiHaat uses SSLCommerz sandbox for this assignment. When gateway credentials are
        absent, a local simulated checkout posts the same callbacks so you can review every
        outcome without a real charge.
      </p>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {notes.map(({ icon: Icon, title, text }) => (
          <div key={title} className="surface p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
              <Icon size={20} />
            </span>
            <h2 className="mt-4 font-display text-lg text-forest">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-4 rounded-2xl bg-forest p-7 text-white">
        <ShieldCheck size={22} className="mt-0.5 shrink-0 text-gold" />
        <div>
          <h2 className="font-display text-lg">Your card details never touch our servers</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Card data stays with the payment gateway. We only store the transaction reference,
            amount, status, and the order it belongs to.
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/dashboard/user/orders" className="btn-primary">
          View my orders <ArrowRight size={16} />
        </Link>
        <Link href="/batches" className="btn-secondary">Browse harvests</Link>
      </div>
    </div>
  );
}
