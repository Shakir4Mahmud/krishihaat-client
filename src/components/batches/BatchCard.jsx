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
        <div className="relative aspect-[4/3] overflow-hidden bg-[#e9eee6] sm:aspect-[16/10]">
          {batch.image ? (
            <CropImage src={batch.image} alt={batch.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">No image</div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-forest/25 to-transparent" />
          <div className="absolute left-2 top-2 flex gap-1.5 sm:left-3 sm:top-3 sm:gap-2">
            <span className="badge !text-[0.6rem] bg-white/95 text-forest shadow-sm sm:!text-[0.72rem]">{batch.category}</span>
            {soldOut && <span className="badge !text-[0.6rem] bg-rose-600 text-white shadow-sm sm:!text-[0.72rem]">Sold Out</span>}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-3.5 sm:p-5">
          <p className="eyebrow mb-1.5 line-clamp-1 !text-[0.6rem] sm:mb-2 sm:!text-[0.72rem]">
            {batch.cropName}<span className="hidden sm:inline"> · {batch.farmName}</span>
          </p>
          <h3 className="line-clamp-2 min-h-[2.5rem] font-display text-[0.95rem] font-semibold leading-snug text-forest sm:min-h-[3.2rem] sm:text-lg">
            {batch.title}
          </h3>

          <div className="mt-3 space-y-1.5 text-xs text-muted sm:mt-4 sm:space-y-2 sm:text-sm">
            <p className="flex items-center gap-1.5 sm:gap-2"><MapPin size={13} className="shrink-0 text-leaf sm:hidden" /><MapPin size={15} className="hidden shrink-0 text-leaf sm:block" /> {batch.district}</p>
            <p className="flex items-center gap-1.5 sm:gap-2"><CalendarDays size={13} className="shrink-0 text-leaf sm:hidden" /><CalendarDays size={15} className="hidden shrink-0 text-leaf sm:block" /> Harvest {shortDate(batch.harvestDate)}</p>
            <p className="flex items-center gap-1.5 sm:gap-2"><Scale size={13} className="shrink-0 text-leaf sm:hidden" /><Scale size={15} className="hidden shrink-0 text-leaf sm:block" /> {batch.availableKg} of {batch.totalKg} kg left</p>
          </div>

          <div className="mt-auto flex items-end justify-between gap-2 border-t border-line pt-3 sm:gap-3 sm:pt-4">
            <div className="rounded-lg bg-cream px-2.5 py-1.5 sm:rounded-xl sm:px-3 sm:py-2">
              <p className="text-[0.58rem] uppercase tracking-wide text-muted sm:text-[0.7rem]">Price per kg</p>
              <p className="font-display text-base font-bold text-forest sm:text-xl">{bdt(batch.pricePerKg)}</p>
            </div>
            <span className="hidden items-center gap-1 text-sm font-semibold text-leaf transition group-hover:text-forest sm:inline-flex">
              View details <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf sm:hidden" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
