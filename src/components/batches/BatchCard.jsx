"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { bdt, shortDate } from "@/lib/format";
import { CropImage } from "@/components/ui/CropImage";

export function BatchCard({ batch, index = 0 }) {
  const soldOut = batch.availableKg <= 0;
  const soldKg = batch.totalKg - batch.availableKg;
  const soldPercent = Math.round((soldKg / batch.totalKg) * 100);
  const delay = Math.min(index * 0.06, 0.3);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: delay }}
      whileHover={{ y: -6 }}
      className="surface flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[4/3]">
        <CropImage src={batch.image} alt={batch.title} className="h-full w-full object-cover" />
        <span className="absolute bottom-0 left-0 rounded-tr-2xl bg-[#f2a900] px-4 py-2 font-display text-2xl font-bold text-[#17261c]">
          {bdt(batch.pricePerKg)} <span className="text-sm">/ kg</span>
        </span>
        {soldOut && (
          <span className="badge absolute right-3 top-3 bg-rose-600 text-white">Sold Out</span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-sm font-bold text-jam">{batch.cropName}</p>
        <h3 className="mt-1 line-clamp-2 min-h-[3.5rem] font-display text-xl font-bold text-forest">{batch.title}</h3>
        <p className="mt-2 truncate text-sm text-muted">{batch.farmName}, {batch.district}</p>
        <p className="text-sm text-muted">Harvest: {shortDate(batch.harvestDate)}</p>

        <div className="mt-4 h-2 rounded-full bg-line">
          <div className="h-2 rounded-full bg-[#1f6b3a]" style={{ width: `${soldPercent}%` }} />
        </div>
        <p className="mt-2 text-sm text-muted">{batch.availableKg} of {batch.totalKg} kg left</p>

        <Link href={`/batches/${batch._id}`} className="btn-primary mt-4">View Details</Link>
      </div>
    </motion.article>
  );
}