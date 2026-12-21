"use client";

import { useState } from "react";
import { toast } from "sonner";
import { BadgeCheck, Save } from "lucide-react";
import { api, endpoints } from "@/lib/api";
import { useAuth } from "@/lib/auth-context";
import { DISTRICTS } from "@/lib/districts";
import { initials, labelFor } from "@/lib/format";
import { StatusBadge } from "@/components/dashboard/StatCard";
import { Spinner } from "@/components/ui/Spinner";
import { CropImage } from "@/components/ui/CropImage";
import { ImageUploadField } from "@/components/ui/ImageUploadField";

function formFromUser(user) {
  return {
    name: user.name || "",
    phone: user.phone || "",
    district: user.district || "",
    address: user.address || "",
    farmName: user.farmName || "",
    image: user.image || "",
  };
}

function ProfileForm({ user, updateUser }) {
  const [form, setForm] = useState(() => formFromUser(user));
  const [busy, setBusy] = useState(false);
  const set = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const save = async (event) => {
    event.preventDefault();
    const body = {};
    for (const [key, value] of Object.entries(form)) {
      if (value.trim()) body[key] = value.trim();
    }
    setBusy(true);
    try {
      const account = await api(endpoints.profile, { method: "PATCH", auth: true, body });
      updateUser(account);
      toast.success("Profile updated");
    } catch (error) {
      toast.error(error.message || "Could not update your profile");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="surface flex flex-wrap items-center gap-5 p-6 sm:p-7">
        <span className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-leaf text-xl font-bold text-white">
          {form.image ? <CropImage src={form.image} alt="" className="h-full w-full object-cover" /> : initials(form.name || user.name)}
        </span>
        <div className="min-w-[12rem] flex-1">
          <h2 className="font-display text-2xl text-forest">{user.name}</h2>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge value={user.role} />
            {user.role === "operator" && (
              <span className={`badge ${user.isVerified ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"}`}>
                <BadgeCheck size={12} className="mr-1 inline" />
                {user.isVerified ? "Verified grower" : "Pending verification"}
              </span>
            )}
          </div>
        </div>
        <p className="text-xs text-muted">Role: {labelFor(user.role)}</p>
      </section>

      <form onSubmit={save} className="surface space-y-5 p-6 sm:p-8">
        <div>
          <h3 className="font-display text-xl text-forest">Edit your details</h3>
          <p className="mt-1 text-xs text-muted">These details are used for delivery updates and grower listings.</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="profile-name">Full name</label>
            <input id="profile-name" className="field" value={form.name} onChange={set("name")} required />
          </div>
          <div>
            <label className="label" htmlFor="profile-phone">Phone</label>
            <input id="profile-phone" className="field" value={form.phone} onChange={set("phone")} placeholder="01XXXXXXXXX" />
          </div>
          <div>
            <label className="label" htmlFor="profile-district">District</label>
            <select id="profile-district" className="field" value={form.district} onChange={set("district")}>
              <option value="">Choose a district</option>
              {DISTRICTS.map((district) => <option key={district}>{district}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <ImageUploadField
              id="profile-image"
              label="Profile photo"
              value={form.image}
              onValueChange={(url) => setForm((current) => ({ ...current, image: url }))}
              previewSrc={form.image}
              placeholder="Upload a photo or paste an image URL"
              hint="Shown in the navbar, reviews and dashboards. JPG, PNG, WebP or GIF."
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="profile-address">Address</label>
          <textarea id="profile-address" className="field min-h-20 resize-y" value={form.address} onChange={set("address")} placeholder="House, road, area" />
        </div>

        {user.role === "operator" && (
          <div>
            <label className="label" htmlFor="profile-farm">Farm name</label>
            <input id="profile-farm" className="field" value={form.farmName} onChange={set("farmName")} placeholder="Your farm or grower group" />
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
          <p className="text-xs text-muted">Your email and role cannot be changed here.</p>
          <button className="btn-primary !py-2 !text-xs" disabled={busy}>
            <Save size={14} /> {busy ? "Saving…" : "Save profile"}
          </button>
        </div>
      </form>
    </div>
  );
}

export function ProfileSettings() {
  const { user, loading, updateUser } = useAuth();

  if (loading || !user) return <Spinner label="Loading your profile" />;
  return <ProfileForm key={user._id} user={user} updateUser={updateUser} />;
}
