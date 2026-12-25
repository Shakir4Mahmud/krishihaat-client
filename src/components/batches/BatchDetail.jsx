"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Clock3,
  MapPin,
  Package,
  Scale,
  ShieldCheck,
  Store,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { useApi } from "@/lib/useApi";
import { api, endpoints } from "@/lib/api";
import { DISTRICTS } from "@/lib/districts";
import { bdt, badgeClass, labelFor, longDate } from "@/lib/format";
import { Spinner } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";

export function BatchDetail() {
  const params = useParams();
  const id = String(params.id || "");
  const router = useRouter();
  const { isAuthenticated, loading: authLoading, user } = useAuth();
  const { data: batch, loading, error } = useApi(id ? endpoints.batch(id) : null);

  const [quantity, setQuantity] = useState("");
  const [phone, setPhone] = useState(user?.phone || "");
  const [district, setDistrict] = useState(user?.district || "");
  const [address, setAddress] = useState(user?.address || "");
  const [submitting, setSubmitting] = useState(false);

  if (loading || authLoading) return <Spinner label="Loading harvest details" />;
  if (error) {
    return (
      <div className="surface mx-auto max-w-2xl p-10 text-center">
        <h1 className="font-display text-2xl text-forest">Harvest not found</h1>
        <p className="mt-3 text-sm text-muted">{error.message}</p>
        <Link href="/batches" className="btn-primary mt-6">Back to all batches</Link>
      </div>
    );
  }
  if (!batch) return null;

  const quantityValue = Number(quantity);
  // why can this person not order? empty text means ordering is allowed
  let blockReason = "";
  if (batch.status !== "open") {
    blockReason = "This batch is not open for new pre-orders.";
  } else if (batch.availableKg <= 0) {
    blockReason = "This batch is sold out.";
  } else if (new Date(batch.harvestDate) < new Date()) {
    blockReason = "The harvest date for this batch has passed.";
  } else if (isAuthenticated && user.role !== "user") {
    blockReason = "Only buyers can place orders.";
  }
  const orderable = blockReason === "";
  const estimated =
    quantityValue > 0
      ? quantityValue * batch.pricePerKg + (batch.deliveryCharge || 0)
      : 0;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!isAuthenticated) {
      toast.error("Please log in to pre-order this harvest");
      router.push(`/login?next=/batches/${id}`);
      return;
    }

    setSubmitting(true);
    try {
      const result = await api(endpoints.orders, {
        method: "POST",
        auth: true,
        body: {
          batchId: id,
          quantityKg: Number(quantity),
          buyerPhone: phone,
          deliveryDistrict: district,
          deliveryAddress: address,
        },
      });

      toast.success("Order reserved — continue to payment");
      if (result.simulated) {
        router.push(`/payment/mock?tran_id=${encodeURIComponent(result.order.tranId)}`);
      } else if (result.gatewayUrl) {
        window.location.assign(result.gatewayUrl);
      } else {
        router.push(`/payment/success?tran_id=${encodeURIComponent(result.order.tranId)}`);
      }
    } catch (err) {
      toast.error(err.message || "Could not place the order");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
      <Link href="/batches" className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-forest">
        <ArrowLeft size={16} /> All harvest batches
      </Link>

      <div className="grid gap-9 lg:grid-cols-[1.1fr_.9fr]">
        <div>
          <div className="overflow-hidden rounded-[2rem] shadow-2xl">
            <CropImage src={batch.image || "/images/products/mango.jpg"} alt={batch.title} className="aspect-[4/3] w-full object-cover transition-transform duration-700 hover:scale-105" />
          </div>

          <div className="surface mt-6 !rounded-3xl p-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="badge bg-gold/25 text-forest">{batch.category}</span>
              <span className={`badge ${badgeClass(batch.status)}`}>{labelFor(batch.status)}</span>
              <span className="text-xs text-muted">Batch ID · {String(batch._id).slice(-8)}</span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-forest lg:text-5xl">{batch.title}</h1>
            <p className="mt-4 leading-relaxed text-muted">
              {batch.description || "A carefully tended harvest reserved before it leaves the field."}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {[
                { icon: MapPin, label: "Farm district", value: batch.district },
                { icon: Store, label: "Grown by", value: batch.farmName },
                { icon: CalendarDays, label: "Harvest date", value: longDate(batch.harvestDate) },
                { icon: Scale, label: "Still available", value: `${batch.availableKg} kg of ${batch.totalKg} kg` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-3 rounded-2xl bg-cream p-4 transition hover:-translate-y-1">
                  <Icon size={18} className="mt-0.5 shrink-0 text-leaf" />
                  <div>
                    <p className="text-xs text-muted">{label}</p>
                    <p className="mt-1 text-sm font-semibold text-forest">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit} className="surface sticky top-24 !rounded-3xl !border-2 !border-leaf p-7 shadow-2xl">
            <p className="eyebrow">Reserve your share</p>
            <div className="mt-3 flex items-end justify-between gap-4 border-b border-line pb-5">
              <div>
                <p className="text-xs text-muted">Price per kilogram</p>
                <p className="font-display text-3xl font-bold text-forest">{bdt(batch.pricePerKg)}</p>
              </div>
              <div className="text-right text-xs text-muted">
                <p>Minimum {batch.minOrderKg} kg</p>
                <p>Delivery {bdt(batch.deliveryCharge)}</p>
              </div>
            </div>

            {!orderable ? (
              <div className="mt-6 rounded-xl bg-rose-50 p-5 text-center text-sm text-rose-700">
                <Package size={22} className="mx-auto mb-2" />
                {blockReason}
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {isAuthenticated && (
                  <div className="space-y-2">
                    <label className="label" htmlFor="buyer-name">Name</label>
                    <input id="buyer-name" className="field" value={user.name} readOnly />
                    <label className="label" htmlFor="buyer-email">Email</label>
                    <input id="buyer-email" className="field" value={user.email} readOnly />
                  </div>
                )}
                <div>
                  <label className="label" htmlFor="quantity">Quantity (kg)</label>
                  <input
                    id="quantity"
                    className="field"
                    type="number"
                    min={batch.minOrderKg}
                    max={batch.availableKg}
                    value={quantity}
                    onChange={(event) => setQuantity(event.target.value)}
                    placeholder={`At least ${batch.minOrderKg} kg`}
                    required
                  />
                </div>
                <div>
                  <label className="label" htmlFor="phone">Phone for delivery updates</label>
                  <input
                    id="phone"
                    className="field"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="01XXXXXXXXX"
                    required
                  />
                </div>
                <div>
                  <label className="label" htmlFor="district">Delivery district</label>
                  <select
                    id="district"
                    className="field"
                    value={district}
                    onChange={(event) => setDistrict(event.target.value)}
                    required
                  >
                    <option value="">Choose a district</option>
                    {DISTRICTS.map((item) => <option key={item}>{item}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label" htmlFor="address">Full delivery address</label>
                  <textarea
                    id="address"
                    className="field min-h-20 resize-y"
                    value={address}
                    onChange={(event) => setAddress(event.target.value)}
                    placeholder="House, road, area, postcode"
                    required
                  />
                </div>

                <div className="flex items-center justify-between rounded-xl bg-cream px-4 py-3">
                  <span className="text-sm text-muted">Estimated total</span>
                  <span className="font-display text-xl font-bold text-forest">{bdt(estimated)}</span>
                </div>

                <button className="btn-primary w-full !rounded-full !py-4" disabled={submitting}>
                  {submitting ? "Reserving…" : "Pre-order & pay"}
                </button>
                <p className="flex items-center justify-center gap-2 text-xs text-muted">
                  <ShieldCheck size={14} className="text-leaf" /> Final total is confirmed by the server before payment.
                </p>
              </div>
            )}

            <div className="mt-6 grid gap-2 border-t border-line pt-5 text-xs text-muted">
              <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-leaf" /> Verified grower group</p>
              <p className="flex items-center gap-2"><Clock3 size={14} className="text-leaf" /> Harvest planned around real orders</p>
              <p className="flex items-center gap-2"><Package size={14} className="text-leaf" /> Tracked dispatch and delivery</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export function BatchDetailFallback() {
  return <Spinner label="Loading harvest details" />;
}