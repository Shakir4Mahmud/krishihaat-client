"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { CropImage } from "@/components/ui/CropImage";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// month numbers start from 0 (0 = January)
const crops = [
  { name: "Tomato", months: [11, 0, 1, 2] },
  { name: "Potato", months: [0, 1, 2] },
  { name: "Honey", months: [3, 4, 5] },
  { name: "Lychee", months: [4, 5] },
  { name: "Mango", months: [4, 5, 6] },
  { name: "Pineapple", months: [5, 6, 7] },
  { name: "Green Chilli", months: [7, 8, 9] },
  { name: "Chinigura Rice", months: [10, 11] },
];

export function Hero() {
  const [selectedMonth, setSelectedMonth] = useState(0);

  // show the current month when the page opens
  useEffect(() => {
    const timer = setTimeout(() => {
      const today = new Date();
      const currentMonth = today.getMonth();
      setSelectedMonth(currentMonth);
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const seasonCrops = crops.filter((crop) => crop.months.includes(selectedMonth));

  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-5xl font-bold leading-tight text-forest lg:text-7xl">
              Book the harvest before it is picked.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted">
              Reserve by the kilo from verified farmer groups. It is delivered to you after harvest.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/batches" className="btn-primary">Browse harvests</Link>
              <Link href="/register" className="btn-secondary">Sell your harvest</Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
          >
            <CropImage
              src="/images/products/mango.jpg"
              alt="Fresh Himsagar mangoes"
              className="aspect-[4/3] w-full rounded-t-full object-cover"
            />
          </motion.div>
        </div>

        <div className="surface mt-14 p-5 lg:p-8">
          <h2 className="font-display text-2xl font-bold text-forest">What is being harvested?</h2>
          <p className="mt-1 text-sm text-muted">Pick a month to see the usual season.</p>

          <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
            {months.map((month, index) => {
              let monthStyle = "border-line text-muted hover:border-leaf";
              if (index === selectedMonth) {
                monthStyle = "border-gold bg-forest text-cream";
              }

              return (
                <button
                  key={month}
                  onClick={() => setSelectedMonth(index)}
                  aria-pressed={index === selectedMonth}
                  className={`rounded-lg border-2 py-3 text-sm font-semibold ${monthStyle}`}
                >
                  {month}
                </button>
              );
            })}
          </div>

          <motion.div
            key={selectedMonth}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-5 flex flex-wrap gap-3"
          >
            {seasonCrops.map((crop) => (
              <Link
                key={crop.name}
                href={`/batches?search=${encodeURIComponent(crop.name)}`}
                className="rounded-lg bg-gold/25 px-4 py-2 font-display font-bold text-forest"
              >
                {crop.name}
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}