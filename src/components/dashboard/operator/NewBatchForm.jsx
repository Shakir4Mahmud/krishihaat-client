"use client";

import { useSyncExternalStore, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Sparkles, WandSparkles } from "lucide-react";
import { api, endpoints } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { useAuth } from "@/lib/auth-context";
import { DISTRICTS } from "@/lib/districts";
import { Spinner } from "@/components/ui/Spinner";
import { ImageUploadField } from "@/components/ui/ImageUploadField";

const subscribe = () => () => {};
const tomorrowSnapshot = () => new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 10);

export function NewBatchForm() {
  const router = useRouter();
  const { user } = useAuth();
  const { data: crops, loading } = useApi(endpoints.crops);
  const minDate = useSyncExternalStore(subscribe, tomorrowSnapshot, () => "");
  const [form, setForm] = useState({
    cropId: "",
    title: "",
    description: "",
    image: "",
    district: user?.district || "",
    harvestDate: "",
    totalKg: "",
    pricePerKg: "",
    minOrderKg: "1",
    deliveryCharge: "0",
  });
  const [keywords, setKeywords] = useState("");
  const [writing, setWriting] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const cropId = form.cropId || crops?.[0]?._id || "";
  const selectedCrop = crops?.find((crop) => crop._id === cropId);
  const image = form.image || selectedCrop?.image || "";
  const harvestDate = form.harvestDate || minDate;

  const writeDescription = async () => {
    if (!selectedCrop || !form.district) {
      toast.error("Choose a crop and district first");
      return;
    }
    setWriting(true);
    try {
      const result = await api(endpoints.describeBatch, {
        method: "POST",
        auth: true,
        body: { crop: selectedCrop.name, district: form.district, keywords },
      });
      setForm((current) => ({ ...current, description: result.description }));
      toast.success(result.mode === "gemini" ? "Gemini drafted your description" : "Description drafted from local templates");
    } catch (error) {
      toast.error(error.message || "Could not draft a description");
    } finally {
      setWriting(false);
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const batch = await api(endpoints.batches, {
        method: "POST",
        auth: true,
        body: {
          cropId,
          title: form.title,
          description: form.description,
          image,
          district: form.district,
          harvestDate: new Date(harvestDate).toISOString(),
          totalKg: Number(form.totalKg),
          pricePerKg: Number(form.pricePerKg),
          minOrderKg: Number(form.minOrderKg),
          deliveryCharge: Number(form.deliveryCharge),
        },
      });
      toast.success("Harvest batch published");
      router.push(`/dashboard/operator/batches/${batch._id}`);
    } catch (error) {
      toast.error(error.message || "Could not publish this batch");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Spinner label="Loading crop catalogue" />;

  return (
    <form onSubmit={submit} className="surface space-y-7 p-6 sm:p-8">
      <div>
        <p className="eyebrow">New harvest</p>
        <h2 className="mt-2 font-display text-2xl text-forest">Publish a batch</h2>
        <p className="mt-2 text-sm text-muted">Buyers reserve in kilograms. Stock is reduced only after a valid payment.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="crop">Crop</label>
          <select id="crop" className="field" value={cropId} onChange={set("cropId")} required>
            <option value="">Choose a crop</option>
            {crops?.map((crop) => (
              <option key={crop._id} value={crop._id}>{crop.name} · {crop.category}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="title">Batch title</label>
          <input id="title" className="field" value={form.title} onChange={set("title")} placeholder="e.g. Ripe mangoes from Gazipur" minLength={5} required />
        </div>
        <div>
          <label className="label" htmlFor="district">Farm district</label>
          <select id="district" className="field" value={form.district} onChange={set("district")} required>
            <option value="">Choose a district</option>
            {DISTRICTS.map((district) => <option key={district}>{district}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="harvestDate">Harvest date</label>
          <input id="harvestDate" className="field" type="date" min={minDate || undefined} value={harvestDate} onChange={set("harvestDate")} required />
        </div>
        <div>
          <label className="label" htmlFor="totalKg">Total harvest (kg)</label>
          <input id="totalKg" className="field" type="number" min="1" value={form.totalKg} onChange={set("totalKg")} placeholder="500" required />
        </div>
        <div>
          <label className="label" htmlFor="minOrderKg">Minimum order (kg)</label>
          <input id="minOrderKg" className="field" type="number" min="1" value={form.minOrderKg} onChange={set("minOrderKg")} required />
        </div>
        <div>
          <label className="label" htmlFor="pricePerKg">Price per kg (BDT)</label>
          <input id="pricePerKg" className="field" type="number" min="1" value={form.pricePerKg} onChange={set("pricePerKg")} placeholder="120" required />
        </div>
        <div>
          <label className="label" htmlFor="deliveryCharge">Delivery charge (BDT)</label>
          <input id="deliveryCharge" className="field" type="number" min="0" value={form.deliveryCharge} onChange={set("deliveryCharge")} required />
        </div>
      </div>

      <ImageUploadField
        id="image"
        label="Harvest photo"
        value={form.image}
        onValueChange={(url) => setForm((current) => ({ ...current, image: url }))}
        previewSrc={image}
        placeholder={selectedCrop?.image || "/images/products/mango.jpg"}
        hint="Upload a clear photo of this harvest to ImgBB, or leave blank to use the crop's default image."
      />

      <div className="rounded-xl border border-line bg-cream/50 p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex-1">
            <label className="label flex items-center gap-2" htmlFor="description">
              <Sparkles size={14} className="text-leaf" /> Buyer-facing description
            </label>
            <textarea
              id="description"
              className="field mt-2 min-h-28 resize-y bg-white"
              value={form.description}
              onChange={set("description")}
              placeholder="What makes this harvest special?"
            />
          </div>
          <div className="w-full sm:w-64">
            <label className="label" htmlFor="keywords">AI highlight keywords</label>
            <input id="keywords" className="field mt-2 bg-white" value={keywords} onChange={(event) => setKeywords(event.target.value)} placeholder="sweet, organic, farm fresh" />
            <button type="button" className="btn-ghost mt-2 w-full !py-2 !text-xs" onClick={writeDescription} disabled={writing}>
              <WandSparkles size={14} /> {writing ? "Writing…" : "Draft with AI"}
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs text-muted">Uses Gemini when a key is configured, otherwise a local grounded template.</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="text-xs text-muted">Category is taken from the selected crop: {selectedCrop?.category || "—"}.</p>
        <button className="btn-primary" disabled={submitting}>{submitting ? "Publishing…" : "Publish harvest"}</button>
      </div>
    </form>
  );
}
