import { badgeClass, labelFor } from "@/lib/format";

export function StatCard({ label, value, hint, icon: Icon, tone = "leaf" }) {
  const toneClass = tone === "gold" ? "bg-[#fbf1dc] text-[#a87718]" : "bg-[#eaf2ea] text-leaf";
  return (
    <div className="surface p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs text-muted">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold text-forest">{value}</p>
          {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
        </div>
        {Icon && <span className={`flex h-10 w-10 items-center justify-center rounded-full ${toneClass}`}><Icon size={19} /></span>}
      </div>
    </div>
  );
}

export function StatusBadge({ value }) {
  return <span className={`badge ${badgeClass(value)}`}>{labelFor(value)}</span>;
}
