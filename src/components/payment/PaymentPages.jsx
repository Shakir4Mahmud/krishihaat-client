"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import {
  AlertTriangle,
  ArrowRight,
  Ban,
  CheckCircle2,
  CreditCard,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { API_BASE, api, endpoints } from "@/lib/api";
import { Spinner } from "@/components/ui/Spinner";
import { bdt, labelFor, longDate } from "@/lib/format";

function StatusCard({ kind }) {
  const searchParams = useSearchParams();
  const tranId = searchParams.get("tran_id") || "";
  const result = searchParams.get("result") || "";
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    if (authLoading) return () => { active = false; };
    if (!isAuthenticated || !tranId) {
      Promise.resolve().then(() => { if (active) setLoading(false); });
      return () => { active = false; };
    }

    api(endpoints.paymentResult(tranId), { auth: true })
      .then((data) => { if (active) setOrder(data); })
      .catch((err) => { if (active) setError(err.message); })
      .finally(() => { if (active) setLoading(false); });

    return () => { active = false; };
  }, [authLoading, isAuthenticated, tranId]);

  const config = {
    success: {
      icon: CheckCircle2,
      title: "Pre-order confirmed",
      text: "Thank you! Your harvest is reserved and the farm has your order.",
      className: "bg-emerald-50 text-emerald-700",
    },
    fail: {
      icon: AlertTriangle,
      title: "Payment did not go through",
      text: "No amount was reserved. You can return to the batch and try again.",
      className: "bg-rose-50 text-rose-700",
    },
    cancel: {
      icon: Ban,
      title: "Payment cancelled",
      text: "You stopped the checkout safely. Your order was not confirmed.",
      className: "bg-amber-50 text-amber-700",
    },
  }[kind];

  // the last kg was taken by another buyer before this payment finished
  if (result === "refund_pending") {
    config.title = "Sold out, refund pending";
    config.text = "Your payment was received, but the batch sold out. Your money will be refunded.";
    config.className = "bg-amber-50 text-amber-700";
    config.icon = AlertTriangle;
  }

  const Icon = config.icon;

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 lg:px-8 lg:py-20">
      <div className="surface overflow-hidden" role="status" aria-live="polite">
        <div className={`flex flex-col items-center px-7 py-10 text-center ${config.className}`}>
          <Icon size={46} strokeWidth={1.6} />
          <h1 className="mt-5 font-display text-3xl">{config.title}</h1>
          <p className="mt-3 max-w-md text-sm leading-relaxed">{config.text}</p>
          {result && <p className="mt-3 text-xs uppercase tracking-wide opacity-70">Gateway result: {labelFor(result)}</p>}
        </div>

        <div className="px-7 py-7">
          {!tranId ? (
            <p className="text-center text-sm text-muted">No transaction reference was supplied.</p>
          ) : !isAuthenticated ? (
            <div className="text-center text-sm text-muted">
              <Link href={`/login?next=/payment/${kind}?tran_id=${encodeURIComponent(tranId)}`} className="font-semibold text-leaf hover:underline">
                Sign in
              </Link>{" "}
              to see this order.
            </div>
          ) : loading || authLoading ? (
            <Spinner label="Checking payment status" />
          ) : error ? (
            <p className="text-center text-sm text-rose-700">{error}</p>
          ) : order ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["Transaction", order.tranId],
                ["Harvest", order.batchTitle],
                ["Quantity", `${order.quantityKg} kg`],
                ["Total paid", bdt(order.totalAmount)],
                ["Order status", labelFor(order.status)],
                ["Payment status", labelFor(order.paymentStatus)],
                ["Harvest date", longDate(order.harvestDate)],
                ["Delivery district", order.deliveryDistrict],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl bg-cream px-4 py-3">
                  <p className="text-xs text-muted">{label}</p>
                  <p className="mt-1 break-words text-sm font-semibold text-forest">{value}</p>
                </div>
              ))}
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/dashboard/user/orders" className="btn-primary">View my orders <ArrowRight size={16} /></Link>
            <Link href="/batches" className="btn-secondary">Browse more harvests</Link>
          </div>
        </div>
      </div>

      <p className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
        <ShieldCheck size={14} className="text-leaf" /> KrishiHaat never stores card details.
      </p>
      <div className="mx-auto mt-5 flex max-w-md flex-col items-center rounded-2xl border border-line bg-white/70 px-5 py-4 text-center">
        <p className="text-sm font-semibold text-forest">Need help with this payment?</p>
        <p className="mt-1 text-xs text-muted">Learn how confirmations, failures, and refunds are handled.</p>
        <Link href="/payment/help" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-leaf hover:text-forest">
          Read payment help <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export function PaymentSuccess() { return <StatusCard kind="success" />; }
export function PaymentFail() { return <StatusCard kind="fail" />; }
export function PaymentCancel() { return <StatusCard kind="cancel" />; }

async function postMockCallback(path, params) {
  const response = await fetch(`${API_BASE}/payment/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params),
    // The API answers callbacks with a 303 back to this app. Following that
    // redirect from a cross-origin fetch turns it into a CORS request for an
    // HTML page, which browsers block even though the callback succeeded.
    // Keep the 303 opaque and let the Next router open the result page.
    redirect: "manual",
  });
  if (response.type === "opaqueredirect") return;
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    throw new Error(payload?.message || "Payment could not be processed. Please try again.");
  }
}

export function MockCheckout() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const tranId = searchParams.get("tran_id") || "";
  const { isAuthenticated, loading: authLoading } = useAuth();
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);
  const submitted = useRef(false);

  useEffect(() => {
    let active = true;
    if (authLoading || !isAuthenticated || !tranId) return () => { active = false; };
    api(endpoints.paymentResult(tranId), { auth: true })
      .then((data) => { if (active) setOrder(data); })
      .catch((err) => toast.error(err.message));
    return () => { active = false; };
  }, [authLoading, isAuthenticated, tranId]);

  const confirm = async () => {
    if (busy || submitted.current) return;
    submitted.current = true;
    setBusy(true);
    try {
      // A form-shaped POST matches the SSLCommerz success callback exactly.
      // The server validates/deducts stock atomically before redirecting.
      await postMockCallback("success", {
        tran_id: tranId,
        val_id: "SIMULATED",
        card_type: "SANDBOX",
      });
      // After card confirmation, go straight to the buyer's orders instead of
      // rendering a separate confirmation page.
      router.push("/dashboard/user/orders");
    } catch (error) {
      submitted.current = false;
      toast.error(
        error?.message && error.message !== "Failed to fetch"
          ? error.message
          : "Cannot reach the payment server. Please make sure the API is running, then try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  const decline = async () => {
    if (busy || submitted.current) return;
    submitted.current = true;
    setBusy(true);
    try {
      await postMockCallback("fail", { tran_id: tranId });
      router.push(`/payment/fail?tran_id=${encodeURIComponent(tranId)}&result=failed`);
    } catch (error) {
      submitted.current = false;
      toast.error(
        error?.message && error.message !== "Failed to fetch"
          ? error.message
          : "Cannot reach the payment server. Please make sure the API is running, then try again.",
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 py-14 lg:px-8 lg:py-20">
      <div className="surface p-8 text-center sm:p-10">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
          <CreditCard size={26} />
        </span>
        <p className="eyebrow mt-6">Sandbox checkout</p>
        <h1 className="mt-3 font-display text-3xl text-forest">Simulated payment</h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted">
          SSLCommerz credentials are not configured yet, so this checkout demonstrates the
          same success and failure callbacks without charging any money.
        </p>

        {!isAuthenticated ? (
          <div className="mt-7 text-sm text-muted">
            <Link href={`/login?next=/payment/mock?tran_id=${encodeURIComponent(tranId)}`} className="font-semibold text-leaf hover:underline">Sign in</Link> to continue.
          </div>
        ) : !order ? (
          <div className="mt-7"><Spinner label="Loading your reservation" /></div>
        ) : (
          <div className="mt-8 rounded-2xl bg-cream p-6 text-left">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <div>
                <p className="text-xs text-muted">Order for</p>
                <p className="font-semibold text-forest">{order.batchTitle}</p>
              </div>
              <p className="font-display text-2xl font-bold text-forest">{bdt(order.totalAmount)}</p>
            </div>
            <p className="mt-4 break-words text-xs text-muted">Transaction · {order.tranId}</p>
            <p className="mt-1 text-xs text-muted">{order.quantityKg} kg · {labelFor(order.status)}</p>
          </div>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button className="btn-primary" onClick={confirm} disabled={busy || !order}>
            {busy ? "Processing…" : "Confirm payment"}
          </button>
          <button className="btn-ghost" onClick={decline} disabled={busy || !order}>Simulate failure</button>
        </div>
        <p className="mt-6 text-xs text-muted">
          This is a review-only simulation. <Link href="/payment/help" className="font-semibold text-leaf hover:underline">How payments work</Link>
        </p>
      </div>
    </div>
  );
}

export function PaymentFallback() {
  return <div className="mx-auto max-w-3xl px-5 py-20"><div className="skeleton h-96 rounded-2xl" /></div>;
}