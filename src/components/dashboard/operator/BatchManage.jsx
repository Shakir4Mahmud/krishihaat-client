"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ArrowLeft, CreditCard, ExternalLink, Package, Scale, Trash2, Users } from "lucide-react";
import { api, endpoints } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { bdt, longDate, shortDate } from "@/lib/format";
import { StatCard, StatusBadge } from "@/components/dashboard/StatCard";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Spinner } from "@/components/ui/Spinner";
import { ImageUploadField } from "@/components/ui/ImageUploadField";

const transitions = {
  open: ["dispatched", "cancelled"],
  dispatched: ["delivered"],
  delivered: [],
  cancelled: [],
};

function formFromBatch(batch) {
  return {
    title: batch.title || "",
    description: batch.description || "",
    totalKg: String(batch.totalKg ?? ""),
    pricePerKg: String(batch.pricePerKg ?? ""),
    minOrderKg: String(batch.minOrderKg ?? ""),
    deliveryCharge: String(batch.deliveryCharge ?? ""),
    image: batch.image || "",
  };
}

function ManageControls({ batch, orders, summary, busy, setBusy, onConfirm, onSaved, onDelete }) {
  const [form, setForm] = useState(() => formFromBatch(batch));
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));
  const canEdit = batch.status === "open";

  const saveChanges = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      await api(endpoints.batch(batch._id), {
        method: "PATCH",
        auth: true,
        body: {
          title: form.title,
          description: form.description,
          totalKg: Number(form.totalKg),
          pricePerKg: Number(form.pricePerKg),
          minOrderKg: Number(form.minOrderKg),
          deliveryCharge: Number(form.deliveryCharge),
          image: form.image.trim(),
        },
      });
      toast.success("Batch details updated");
      await onSaved();
    } catch (err) {
      toast.error(err.message || "Could not save changes");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Orders" value={summary.totalOrders} hint="All buyer reservations" icon={Users} />
        <StatCard label="Harvest sold" value={`${summary.totalKgSold} kg`} hint={`${summary.kgLeft} kg still open`} icon={Scale} />
        <StatCard label="Revenue" value={bdt(summary.revenue)} hint="Paid orders only" icon={CreditCard} />
        <StatCard label="Published" value={shortDate(batch.createdAt)} hint={`${batch.totalKg} kg total`} icon={Package} tone="gold" />
      </div>

      <div className="surface p-6 sm:p-7">
        <h3 className="font-display text-xl text-forest">Order book</h3>
        {!orders?.length ? (
          <p className="mt-4 rounded-xl bg-cream p-5 text-sm text-muted">No buyers have reserved this harvest yet.</p>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[46rem] text-left text-sm">
              <thead className="border-b border-line bg-cream/60 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Buyer</th>
                  <th className="px-4 py-3 font-semibold">Quantity</th>
                  <th className="px-4 py-3 font-semibold">Total</th>
                  <th className="px-4 py-3 font-semibold">Order</th>
                  <th className="px-4 py-3 font-semibold">Payment</th>
                  <th className="px-4 py-3 font-semibold">Placed</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="px-4 py-3">
                      <p className="font-semibold text-forest">{order.buyerName}</p>
                      <p className="mt-0.5 text-xs text-muted">{order.deliveryDistrict}</p>
                    </td>
                    <td className="px-4 py-3 text-muted">{order.quantityKg} kg</td>
                    <td className="px-4 py-3 font-semibold text-forest">{bdt(order.totalAmount)}</td>
                    <td className="px-4 py-3"><StatusBadge value={order.status} /></td>
                    <td className="px-4 py-3"><StatusBadge value={order.paymentStatus} /></td>
                    <td className="px-4 py-3 text-xs text-muted">{longDate(order.createdAt)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="surface p-6 sm:p-7">
          <h3 className="font-display text-xl text-forest">Update stock & price</h3>
          <p className="mt-1 text-xs text-muted">Available stock is recalculated from already-sold kilograms.</p>
          <form onSubmit={saveChanges} className="mt-5 space-y-4">
            <div>
              <label className="label" htmlFor="edit-title">Batch title</label>
              <input id="edit-title" className="field" value={form.title} onChange={set("title")} disabled={!canEdit} required />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="edit-total">Total kg</label>
                <input id="edit-total" className="field" type="number" min="1" value={form.totalKg} onChange={set("totalKg")} disabled={!canEdit} required />
              </div>
              <div>
                <label className="label" htmlFor="edit-min">Minimum kg</label>
                <input id="edit-min" className="field" type="number" min="1" value={form.minOrderKg} onChange={set("minOrderKg")} disabled={!canEdit} required />
              </div>
              <div>
                <label className="label" htmlFor="edit-price">Price per kg</label>
                <input id="edit-price" className="field" type="number" min="1" value={form.pricePerKg} onChange={set("pricePerKg")} disabled={!canEdit} required />
              </div>
              <div>
                <label className="label" htmlFor="edit-delivery">Delivery charge</label>
                <input id="edit-delivery" className="field" type="number" min="0" value={form.deliveryCharge} onChange={set("deliveryCharge")} disabled={!canEdit} required />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="edit-description">Description</label>
              <textarea id="edit-description" className="field min-h-20 resize-y" value={form.description} onChange={set("description")} disabled={!canEdit} />
            </div>
            <ImageUploadField
              id="edit-image"
              label="Harvest photo"
              value={form.image}
              onValueChange={(url) => setForm((current) => ({ ...current, image: url }))}
              previewSrc={form.image || batch.image}
              placeholder="/images/products/mango.jpg"
              hint={canEdit ? "Upload a new photo to ImgBB or keep the current harvest image." : "Only open batches can change the harvest photo."}
              disabled={!canEdit}
            />
            <button className="btn-primary !py-2 !text-xs" disabled={busy || !canEdit}>
              {canEdit ? "Save changes" : "Only open batches can be edited"}
            </button>
          </form>
        </section>

        <section className="surface p-6 sm:p-7">
          <h3 className="font-display text-xl text-forest">Fulfilment</h3>
          <p className="mt-1 text-xs text-muted">Status changes also update every linked buyer order.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            {transitions[batch.status]?.length ? (
              transitions[batch.status].map((target) => (
                <button
                  key={target}
                  className="btn-primary !py-2 !text-xs capitalize"
                  disabled={busy}
                  onClick={() =>
                    onConfirm({
                      kind: "status",
                      target,
                      title: `Mark batch ${target}?`,
                      description:
                        target === "cancelled"
                          ? "Confirmed orders will be cancelled and marked refund pending."
                          : `All linked orders will move to ${target}.`,
                      confirmLabel: `Mark ${target}`,
                      danger: target === "cancelled",
                    })
                  }
                >
                  Mark {target}
                </button>
              ))
            ) : (
              <p className="text-sm text-muted">This batch has reached its final state.</p>
            )}
          </div>
          <div className="mt-7 rounded-xl bg-cream p-5 text-xs leading-relaxed text-muted">
            <p className="font-semibold text-forest">Status path</p>
            <p className="mt-2">Open → Dispatched → Delivered. You may also cancel an open batch before dispatch.</p>
          </div>
          {canEdit && (
            <button
              className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-rose-600 hover:underline"
              onClick={onDelete}
            >
              <Trash2 size={14} /> Delete this batch
            </button>
          )}
        </section>
      </div>
    </>
  );
}

export function BatchManage() {
  const params = useParams();
  const id = String(params.id || "");
  const router = useRouter();
  const { data, loading, error, reload } = useApi(id ? endpoints.batchOrders(id) : null, { auth: true });
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(null);

  const runConfirmed = async () => {
    if (!confirm) return;
    setBusy(true);
    try {
      if (confirm.kind === "status") {
        await api(endpoints.batchStatus(id), { method: "PATCH", auth: true, body: { status: confirm.target } });
        toast.success(`Batch marked ${confirm.target}`);
        await reload();
      } else {
        await api(endpoints.batch(id), { method: "DELETE", auth: true });
        toast.success("Batch deleted");
        router.push("/dashboard/operator/batches");
        return;
      }
    } catch (err) {
      toast.error(err.message || "Could not update this batch");
    } finally {
      setBusy(false);
      setConfirm(null);
    }
  };

  if (loading) return <Spinner label="Loading batch details" />;
  if (error || !data?.batch) {
    return (
      <div className="surface p-10 text-center">
        <h2 className="font-display text-xl text-forest">Batch unavailable</h2>
        <p className="mt-2 text-sm text-muted">{error?.message || "This harvest could not be loaded."}</p>
        <Link href="/dashboard/operator/batches" className="btn-primary mt-6">Back to my batches</Link>
      </div>
    );
  }

  const { batch, orders, summary } = data;

  return (
    <div className="space-y-7">
      <Link href="/dashboard/operator/batches" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-forest">
        <ArrowLeft size={16} /> My batches
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="font-display text-2xl text-forest">{batch.title}</h2>
            <StatusBadge value={batch.status} />
          </div>
          <p className="mt-2 text-sm text-muted">
            {batch.cropName} · {batch.district} · Harvest {shortDate(batch.harvestDate)}
          </p>
        </div>
        <Link href={`/batches/${batch._id}`} target="_blank" className="btn-ghost !py-2 !text-xs">
          <ExternalLink size={14} /> Public view
        </Link>
      </div>

      <ManageControls
        key={`${batch._id}-${batch.updatedAt || ""}`}
        batch={batch}
        orders={orders}
        summary={summary}
        busy={busy}
        setBusy={setBusy}
        onConfirm={setConfirm}
        onSaved={reload}
        onDelete={() =>
          setConfirm({
            kind: "delete",
            title: "Delete this batch?",
            description: "Open batches with no paid orders can be removed. This also removes unpaid orders for this batch.",
            confirmLabel: "Delete batch",
            danger: true,
          })
        }
      />

      <ConfirmDialog
        open={Boolean(confirm)}
        title={confirm?.title || ""}
        description={confirm?.description || ""}
        confirmLabel={confirm?.confirmLabel || "Confirm"}
        danger={confirm?.danger}
        onCancel={() => setConfirm(null)}
        onConfirm={runConfirmed}
      />
      {busy && !confirm && <Spinner label="Working" className="!py-4" />}
    </div>
  );
}

export function BatchManageFallback() {
  return <Spinner label="Loading batch details" />;
}
