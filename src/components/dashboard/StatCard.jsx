"use client";

import { motion } from "framer-motion";
import { badgeClass, labelFor } from "@/lib/format";

export function StatCard({ label, value, hint, icon: Icon, tone = "leaf" }) {
  let toneClass = "bg-leaf/15 text-leaf";
  if (tone === "gold") {
    toneClass = "bg-gold/25 text-forest";
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className="surface h-full !rounded-3xl p-6 hover:shadow-2xl"
    >
      {Icon && (
        <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${toneClass}`}>
          <Icon size={22} />
        </span>
      )}
      <p className="mt-5 text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-4xl font-bold text-forest">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </motion.div>
  );
}

export function StatusBadge({ value }) {
  return <span className={`badge ${badgeClass(value)}`}>{labelFor(value)}</span>;
}