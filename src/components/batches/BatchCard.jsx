"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { bdt, shortDate } from "@/lib/format";
import { CropImage } from "@/components/ui/CropImage";

export function BatchCard({ batch, index = 0 }) {
  const [tiltX, setTiltX] = useState(0);
  const [tiltY, setTiltY] = useState(0);

  const soldOut = batch.availableKg <= 0;
  const soldKg = batch.totalKg - batch.availableKg;
  const soldPercent = Math.round((soldKg / batch.totalKg) * 100);
  const delay = Math.min(index * 0.08, 0.4);

  // tilt the card towards the mouse
  const handleMouseMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const mouseX = (event.clientX - box.left) / box.width;
    const mouseY = (event.clientY - box.top) / box.height;
    setTiltY((mouseX - 0.5) * 10);
    setTiltX((0.5 - mouseY) * 10);
  };

  const handleMouseLeave = () => {
    setTiltX(0);
    setTiltY(0);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay }}
      className="h-full"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ rotateX: tiltX, rotateY: tiltY }}
        style={{ transformPerspective: 800 }}
        className="surface group flex h-full flex-col overflow-hidden !rounded-3xl hover:shadow-2xl"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <CropImage src={batch.image} alt={batch.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07130e]/80 to-transparent" />
          <p className="absolute bottom-3 left-4 font-display text-2xl font-bold text-[#d4ee7a]">
            {bdt(batch.pricePerKg)} <span className="text-sm text-white">/ kg</span>
          </p>
          {soldOut && (
            <span className="badge absolute right-3 top-3 bg-rose-600 text-white">Sold Out</span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-3 sm:p-5">
          <p className="text-sm font-bold text-leaf">{batch.cropName}</p>
          <h3 className="mt-1 line-clamp-2 min-h-[3.5rem] font-display text-base font-bold text-forest sm:text-xl">{batch.title}</h3>
          <p className="mt-2 truncate text-sm text-muted">{batch.farmName}, {batch.district}</p>
          <p className="text-sm text-muted">Harvest: {shortDate(batch.harvestDate)}</p>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-line">
            <motion.div
              initial={{ width: "0%" }}
              whileInView={{ width: `${soldPercent}%` }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="h-full bg-[#1f6b3a]"
            />
          </div>
          <p className="mt-2 text-sm text-muted">{batch.availableKg} of {batch.totalKg} kg left</p>

          <Link href={`/batches/${batch._id}`} className="btn-primary mt-4 !rounded-full">View Details</Link>
        </div>
      </motion.div>
    </motion.article>
  );
}