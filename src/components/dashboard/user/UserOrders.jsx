"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { ClipboardList, Star } from "lucide-react";
import { useApi } from "@/lib/useApi";
import { api, endpoints } from "@/lib/api";
import { bdt, longDate, shortDate } from "@/lib/format";
import { StatusBadge } from "@/components/dashboard/StatCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";
import { OrderJourney } from "@/components/dashboard/user/OrderJourney";

const tabs = ["all", "pending", "confirmed", "dispatched", "delivered", "cancelled", "failed"];

export function UserOrders() {
  const [status, setStatus] = useState("all");
  const path = status === "all" ? endpoints.myOrders : `${endpoints.myOrders}?status=${status}`;
  const { data: orders, loading, error, reload } = useApi(path, { auth: true });
  const [reviewOrder, setReviewOrder] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [busy, setBusy] = useState(false);

  const submitReview = async (event) => {
    event.preventDefault();
    if (!reviewOrder) return;
    setBusy(true);
    try {
      await api(`${endpoints.orders}/${reviewOrder._id}/review`, {
        method: "POST",
        auth: true,
        body: { rating: Number(rating), comment },
      });
      toast.success("Thank you for the review");
      setReviewOrder(null);
      setComment("");
      setRating(5);
      reload();
    } catch (err) {
      toast.error(err.message || "Could not submit the review");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setStatus(tab)}
            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
              status === tab ? "bg-forest text-white" : "border border-line bg-white text-muted hover:border-leaf"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {loading ? (
        <Spinner label="Loading your orders" />
      ) : error ? (
        <div className="surface p-6 text-sm text-rose-700">{error.message}</div>
      ) : !orders?.length ? (
        <EmptyState
          title="Nothing here yet"
          description={status === "all" ? "Your pre-orders will appear here." : `You have no ${status} orders.`}
          action="Find a harvest"
          href="/batches"
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order._id} className="surface p-5 sm:p-6">
              <div className="flex flex-wrap items-start gap-4">
                <CropImage src={order.image || "/images/products/mango.jpg"} alt="" className="h-20 w-24 rounded-xl object-cover" />
                <div className="min-w-[14rem] flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-lg text-forest">{order.batchTitle}</h2>
                    <StatusBadge value={order.status} />
                    <StatusBadge value={order.paymentStatus} />
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {order.quantityKg} kg × {bdt(order.pricePerKg)} + {bdt(order.deliveryCharge)} delivery
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Harvest {shortDate(order.harvestDate)} · Ordered {longDate(order.createdAt)}
                  </p>
                  <p className="mt-1 text-xs text-muted">{order.deliveryAddress}, {order.deliveryDistrict}</p>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-bold text-forest">{bdt(order.totalAmount)}</p>
                  <p className="mt-1 break-all text-xs text-muted">{order.tranId}</p>
                </div>
              </div>

              <OrderJourney order={order} />

              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
                {order.gateway === "simulated" && order.paymentStatus === "unpaid" && order.status === "pending" && (
                  <Link href={`/payment/mock?tran_id=${encodeURIComponent(order.tranId)}`} className="btn-primary !py-2 !text-xs">
                    Complete payment
                  </Link>
                )}
                {order.status === "delivered" && (
                  order.review?.rating ? (
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <Star size={14} className="fill-gold text-gold" /> You rated {order.review.rating}/5
                    </span>
                  ) : (
                    <button className="btn-ghost !py-2 !text-xs" onClick={() => setReviewOrder(order)}>
                      <Star size={14} /> Leave a review
                    </button>
                  )
                )}
                <Link href={`/batches/${order.batchId}`} className="text-xs font-semibold text-leaf hover:underline">
                  View harvest
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {reviewOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/50 px-4 backdrop-blur-sm">
          <form onSubmit={submitReview} className="surface w-full max-w-md p-7">
            <h2 className="font-display text-xl text-forest">Rate this harvest</h2>
            <p className="mt-2 text-sm text-muted">{reviewOrder.batchTitle}</p>
            <div className="mt-5 flex gap-2">
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setRating(value)}
                  aria-label={`Rate ${value} stars`}
                >
                  <Star size={28} className={value <= rating ? "fill-gold text-gold" : "text-line"} />
                </button>
              ))}
            </div>
            <textarea
              className="field mt-5 min-h-24 resize-y"
              placeholder="Tell the grower what you thought (optional)"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
            />
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" className="btn-ghost" onClick={() => setReviewOrder(null)}>Cancel</button>
              <button className="btn-primary" disabled={busy}>{busy ? "Sending…" : "Submit review"}</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export function UserOrdersFallback() {
  return <Spinner label="Loading your orders" />;
}