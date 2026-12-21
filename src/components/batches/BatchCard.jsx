"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, MapPin, Scale } from "lucide-react";
import { bdt, shortDate } from "@/lib/format";
import { CropImage } from "@/components/ui/CropImage";

export function BatchCard({ batch, index = 0 }) {
  const soldOut = batch.availableKg <= 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      whileHover={{ y: -5 }}
      className="surface group relative flex h-full flex-col overflow-hidden transition-shadow hover:shadow-[0_20px_45px_-25px_rgba(23,74,50,0.55)]"
    >
      <span className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-leaf via-forest to-gold" />
      <Link
        href={`/batches/${batch._id}`}
        aria-label={`View details for ${batch.title}`}
        className="flex h-full flex-1 cursor-pointer flex-col outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-leaf"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-[#e9eee6]">
          {batch.image ? (
            <CropImage src={batch.image} alt={batch.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">No image</div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-forest/25 to-transparent" />
          <div className="absolute left-3 top-3 flex gap-2">
            <span className="badge bg-white/95 text-forest shadow-sm">{batch.category}</span>
            {soldOut && <span className="badge bg-rose-600 text-white shadow-sm">Sold Out</span>}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="eyebrow mb-2">{batch.cropName} · {batch.farmName}</p>
          <h3 className="line-clamp-2 min-h-[3.2rem] font-display text-lg font-semibold leading-snug text-forest">
            {batch.title}
          </h3>

          <div className="mt-4 space-y-2 text-sm text-muted">
            <p className="flex items-center gap-2"><MapPin size={15} className="text-leaf" /> {batch.district}</p>
            <p className="flex items-center gap-2"><CalendarDays size={15} className="text-leaf" /> Harvest {shortDate(batch.harvestDate)}</p>
            <p className="flex items-center gap-2"><Scale size={15} className="text-leaf" /> {batch.availableKg} of {batch.totalKg} kg left</p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-3 border-t border-line pt-4">
            <div className="rounded-xl bg-cream px-3 py-2">
              <p className="text-[0.7rem] uppercase tracking-wide text-muted">Price per kg</p>
              <p className="font-display text-xl font-bold text-forest">{bdt(batch.pricePerKg)}</p>
            </div>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-leaf transition group-hover:text-forest">
              View details <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
