"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { CropImage } from "@/components/ui/CropImage";
import { BatchCard } from "@/components/batches/BatchCard";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// month numbers start from 0 (0 = January)
const crops = [
  { name: "Tomato", image: "/images/batches/tomato-khulna.jpg", months: [11, 0, 1, 2] },
  { name: "Potato", image: "/images/batches/potato-rangpur.jpg", months: [0, 1, 2] },
  { name: "Honey", image: "/images/batches/honey-satkhira.jpg", months: [3, 4, 5] },
  { name: "Lychee", image: "/images/batches/lychee-naogaon.jpg", months: [4, 5] },
  { name: "Mango", image: "/images/batches/mango-rajshahi.jpg", months: [4, 5, 6] },
  { name: "Pineapple", image: "/images/batches/pineapple-chapai-nawabganj.jpg", months: [5, 6, 7] },
  { name: "Chilli", image: "/images/batches/chilli-bogra.jpg", months: [7, 8, 9] },
  { name: "Rice", image: "/images/batches/rice-natore.jpg", months: [10, 11] },
];

export function HarvestCalendar() {
  const [month, setMonth] = useState(0);
  const [turn, setTurn] = useState(0);
  const [cropName, setCropName] = useState("Tomato");
  const { data, loading, error } = useApi(`${endpoints.batches}?search=${cropName}`);

  const seasonCrops = crops.filter((crop) => crop.months.includes(month));
  const batches = data?.batches || [];

  // turn the wheel by the shortest way
  const chooseMonth = (index) => {
    let difference = index - month;
    if (difference > 6) {
      difference = difference - 12;
    }
    if (difference < -6) {
      difference = difference + 12;
    }
    const newTurn = turn - difference * 30;
    const firstCrop = crops.find((crop) => crop.months.includes(index));

    setTurn(newTurn);
    setMonth(index);
    setCropName(firstCrop.name);
  };

  return (
    <div>
      <section className="overflow-hidden bg-[#07130e] px-5 py-16 text-center text-white">
        <h1 className="font-display text-5xl font-bold lg:text-7xl">
          Harvest <span className="text-[#d4ee7a]">Calendar</span>
        </h1>
        <p className="mt-4 text-white/70">Tap a month and watch the season turn. Seasons are approximate.</p>

        <div className="relative mx-auto mt-12 aspect-square w-full max-w-[520px]">
          <motion.div
            animate={{ rotate: turn }}
            transition={{ type: "spring", stiffness: 60, damping: 14 }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-white/20"
          >
            {months.map((name, index) => {
              const angle = (index * 30 - 90) * (Math.PI / 180);
              const left = (50 + 44 * Math.cos(angle)).toFixed(2);
              const top = (50 + 44 * Math.sin(angle)).toFixed(2);

              return (
                <div key={name} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${left}%`, top: `${top}%` }}>
                  <motion.button
                    animate={{ rotate: -turn, scale: index === month ? 1.3 : 1 }}
                    transition={{ type: "spring", stiffness: 60, damping: 14 }}
                    onClick={() => chooseMonth(index)}
                    aria-pressed={index === month}
                    className={`h-11 w-11 rounded-full text-xs font-bold sm:h-14 sm:w-14 sm:text-sm ${index === month ? "bg-[#d4ee7a] text-[#07130e]" : "bg-white/10"}`}
                  >
                    {name}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>

          <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full bg-white/5">
            <p className="font-display text-3xl font-bold text-[#d4ee7a] sm:text-5xl">{months[month]}</p>
            <div className="mt-3 flex gap-2">
              {seasonCrops.map((crop, index) => (
                <motion.button
                  key={`${month}-${crop.name}`}
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: index * 0.15 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setCropName(crop.name)}
                  aria-label={crop.name}
                  aria-pressed={crop.name === cropName}
                  className={`h-14 w-14 overflow-hidden rounded-full border-2 shadow-xl sm:h-20 sm:w-20 ${crop.name === cropName ? "border-[#d4ee7a]" : "border-white/20 opacity-70"}`}
                >
                  <CropImage src={crop.image} alt={crop.name} className="h-full w-full object-cover" />
                </motion.button>
              ))}
            </div>
            <p className="mt-2 font-bold">{cropName}</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="section-title">Open {cropName} harvests</h2>
        {loading && <p className="mt-8 text-muted">Loading harvests...</p>}
        {error && <p className="mt-8 text-rose-600">Could not load harvests. Please try again.</p>}
        {!loading && !error && batches.length === 0 && (
          <p className="surface mt-8 p-10 text-center text-muted">No {cropName} harvest is open right now. Pick another crop.</p>
        )}
        {!loading && !error && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {batches.map((batch, index) => (
              <BatchCard key={batch._id} batch={batch} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}