export function bdt(amount) {
  return `৳${Number(amount || 0).toLocaleString("en-BD", { maximumFractionDigits: 0 })}`;
}

export function shortDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function longDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function initials(name = "") {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

const badgeStyles = {
  open: "bg-emerald-50 text-emerald-800",
  dispatched: "bg-sky-50 text-sky-800",
  delivered: "bg-forest text-white",
  cancelled: "bg-rose-50 text-rose-800",
  pending: "bg-amber-50 text-amber-800",
  confirmed: "bg-emerald-50 text-emerald-800",
  failed: "bg-rose-50 text-rose-800",
  unpaid: "bg-stone-100 text-stone-700",
  paid: "bg-emerald-50 text-emerald-800",
  refund_pending: "bg-orange-50 text-orange-800",
  VALID: "bg-emerald-50 text-emerald-800",
  FAILED: "bg-rose-50 text-rose-800",
  CANCELLED: "bg-stone-100 text-stone-700",
  operator: "bg-indigo-50 text-indigo-800",
  admin: "bg-forest text-white",
  user: "bg-amber-50 text-amber-800",
};

export function badgeClass(status) {
  return badgeStyles[status] || "bg-stone-100 text-stone-700";
}

export function labelFor(value) {
  if (!value) return "—";
  return String(value)
    .split("_")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" ");
}
