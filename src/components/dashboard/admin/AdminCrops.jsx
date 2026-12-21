"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Leaf, Pencil, Plus, Trash2 } from "lucide-react";
import { api, endpoints } from "@/lib/api";
import { useApi } from "@/lib/useApi";
import { CROP_CATEGORIES, CATEGORY_ICONS } from "@/lib/constants";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";
import { ImageUploadField } from "@/components/ui/ImageUploadField";

const blank = { name: "", category: CROP_CATEGORIES[0], image: "", season: "", description: "", isActive: true };

export function AdminCrops() {
  const { data: crops, loading, error, reload } = useApi(endpoints.allCrops, { auth: true });
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [confirm, setConfirm] = useState(null);

  const set = (key) => (event) => {
    const value = event.target.type === "checkbox" ? event.target.checked : event.target.value;
    setForm((current) => ({ ...current, [key]: value }));
  };

  const startEdit = (crop) => {
    setEditing(crop?._id || "new");
    setForm(crop ? { ...blank, ...crop } : blank);
  };

  const save = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      if (editing === "new") {
        await api(endpoints.crops, { method: "POST", auth: true, body: form });
        toast.success("Crop added to the catalogue");
      } else {
        await api(`${endpoints.crops}/${editing}`, { method: "PATCH", auth: true, body: form });
        toast.success("Crop updated");
      }
      setEditing(null);
      setForm(blank);
      await reload();
    } catch (err) {
      toast.error(err.message || "Could not save this crop");
    } finally {
      setBusy(false);
    }
  };

  const toggle = async (crop) => {
    setBusy(true);
    try {
      await api(`${endpoints.crops}/${crop._id}/toggle`, {
        method: "PATCH",
        auth: true,
        body: { isActive: !crop.isActive },
      });
      toast.success(crop.isActive ? "Crop deactivated" : "Crop activated");
      await reload();
    } catch (err) {
      toast.error(err.message || "Could not change crop status");
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!confirm) return;
    setBusy(true);
    try {
      await api(`${endpoints.crops}/${confirm._id}`, { method: "DELETE", auth: true });
      toast.success("Crop deleted");
      await reload();
    } catch (err) {
      toast.error(err.message || "Could not delete this crop");
    } finally {
      setBusy(false);
      setConfirm(null);
    }
  };

  if (loading) return <Spinner label="Loading crops" />;
  if (error) return <div className="surface p-6 text-sm text-rose-700">{error.message}</div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl text-forest">Crop catalogue</h2>
          <p className="mt-1 text-xs text-muted">Crops define categories and default images for grower batches.</p>
        </div>
        <button className="btn-primary !py-2 !text-xs" onClick={() => startEdit(null)}>
          <Plus size={15} /> Add a crop
        </button>
      </div>

      {editing && (
        <form onSubmit={save} className="surface space-y-5 p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-lg text-forest">{editing === "new" ? "New crop" : "Edit crop"}</h3>
            <button type="button" className="text-xs font-semibold text-muted hover:text-forest" onClick={() => setEditing(null)}>Close</button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="crop-name">Name</label>
              <input id="crop-name" className="field" value={form.name} onChange={set("name")} required />
            </div>
            <div>
              <label className="label" htmlFor="crop-category">Category</label>
              <select id="crop-category" className="field" value={form.category} onChange={set("category")} required>
                {CROP_CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
            </div>
            <div className="sm:col-span-2">
              <ImageUploadField
                id="crop-image"
                label="Crop photo"
                value={form.image}
                onValueChange={(url) => setForm((current) => ({ ...current, image: url }))}
                previewSrc={form.image}
                placeholder="Upload a photo or paste an image URL"
                hint="Used as the catalogue photo and default image for this crop's new batches."
              />
            </div>
            <div>
              <label className="label" htmlFor="crop-season">Season</label>
              <input id="crop-season" className="field" value={form.season} onChange={set("season")} placeholder="e.g. Summer" />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="crop-description">Description</label>
            <textarea id="crop-description" className="field min-h-20 resize-y" value={form.description} onChange={set("description")} />
          </div>
          <label className="flex items-center gap-2 text-sm text-muted">
            <input type="checkbox" className="h-4 w-4 accent-[#2f6b46]" checked={Boolean(form.isActive)} onChange={set("isActive")} />
            Active — growers can select this crop for new batches
          </label>
          <button className="btn-primary !py-2 !text-xs" disabled={busy}>{busy ? "Saving…" : "Save crop"}</button>
        </form>
      )}

      {!crops?.length ? (
        <EmptyState title="No crops in the catalogue" description="Use the button above to add the first crop." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {crops.map((crop) => (
            <article key={crop._id} className="surface p-5">
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-cream text-2xl">
                  {crop.image ? <CropImage src={crop.image} alt="" className="h-full w-full object-cover" /> : CATEGORY_ICONS[crop.category] || <Leaf size={22} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display text-lg text-forest">{crop.name}</h3>
                    <span className={`badge ${crop.isActive ? "bg-emerald-50 text-emerald-800" : "bg-stone-100 text-stone-700"}`}>
                      {crop.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted">{crop.category}{crop.season ? ` · ${crop.season}` : ""}</p>
                </div>
              </div>
              {crop.description && <p className="mt-4 line-clamp-2 text-sm text-muted">{crop.description}</p>}
              <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-4 text-xs font-semibold text-leaf">
                <button onClick={() => startEdit(crop)} className="inline-flex items-center gap-1"><Pencil size={13} /> Edit</button>
                <button onClick={() => toggle(crop)} disabled={busy} className="inline-flex items-center gap-1">
                  {crop.isActive ? "Deactivate" : "Activate"}
                </button>
                <button
                  onClick={() => setConfirm(crop)}
                  className="inline-flex items-center gap-1 text-rose-600"
                >
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(confirm)}
        title={`Delete ${confirm?.name || "crop"}?`}
        description="Crops used by a batch cannot be deleted. Deactivate it instead."
        confirmLabel="Delete"
        danger
        onCancel={() => setConfirm(null)}
        onConfirm={remove}
      />
    </div>
  );
}
