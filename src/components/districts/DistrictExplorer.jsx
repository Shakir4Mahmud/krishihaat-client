"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { useState } from "react";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";
import { BatchCard } from "@/components/batches/BatchCard";
import { CropImage } from "@/components/ui/CropImage";

// district names must be spelled the same as in the database
const districts = [
  { name: "Rajshahi", famous: "Mango", image: "mango-rajshahi" },
  { name: "Naogaon", famous: "Lychee and rice", image: "lychee-naogaon" },
  { name: "Satkhira", famous: "Sundarbans honey", image: "honey-satkhira" },
  { name: "Natore", famous: "Rice", image: "rice-natore" },
  { name: "Tangail", famous: "Pineapple", image: "pineapple-tangail" },
  { name: "Rangpur", famous: "Potato", image: "potato-rangpur" },
  { name: "Khulna", famous: "Tomato", image: "tomato-khulna" },
  { name: "Gazipur", famous: "Vegetables", image: "brinjal-gazipur" },
];

export function DistrictExplorer() {
  const [selected, setSelected] = useState("Rajshahi");
  const { data, loading, error } = useApi(`${endpoints.batches}?district=${selected}`);
  const batches = data?.batches || [];

  const chooseDistrict = (name) => {
    setSelected(name);
    const results = document.getElementById("district-results");
    results.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      <section className="bg-[#07130e] px-5 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="font-display text-5xl font-bold lg:text-7xl">
            Every district has <span className="text-[#d4ee7a]">its taste.</span>
          </motion.h1>
          <p className="mt-4 text-white/70">Pick a district and see what its farmers are growing now.</p>

          {/* cards open wider when the mouse is over them */}
          <div className="mt-12 flex flex-col gap-3 lg:h-[460px] lg:flex-row">
            {districts.map((district, index) => {
              const isSelected = district.name === selected;

              return (
                <motion.button
                  key={district.name}
                  initial={{ opacity: 0, y: 80 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => chooseDistrict(district.name)}
                  aria-pressed={isSelected}
                  className={`group relative h-40 overflow-hidden rounded-3xl border-2 text-left transition-[flex-grow,border-color] duration-500 lg:h-full lg:basis-0 lg:hover:grow-[4] ${isSelected ? "border-[#d4ee7a] lg:grow-[4]" : "border-transparent lg:grow"}`}
                >
                  <CropImage src={`/images/batches/${district.image}.jpg`} alt={district.famous} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#07130e] to-transparent" />
                  <span className="absolute bottom-4 left-4 right-4">
                    <MapPin size={18} className="text-[#d4ee7a]" />
                    <span className={`mt-1 block font-display text-xl font-bold lg:whitespace-nowrap ${isSelected ? "" : "lg:text-sm lg:group-hover:text-xl"}`}>{district.name}</span>
                    <span className={`block truncate text-sm text-white/75 ${isSelected ? "" : "lg:hidden lg:group-hover:block"}`}>{district.famous}</span>
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      <section id="district-results" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">Fresh from {selected}</h2>
          <Link href={`/batches?district=${selected}`} className="btn-secondary !rounded-full">
            See all <ArrowRight size={16} />
          </Link>
        </div>
        {loading && <p className="mt-8 text-muted">Loading harvests...</p>}
        {error && <p className="mt-8 text-rose-600">Could not load harvests. Please try again.</p>}
        {!loading && !error && batches.length === 0 && (
          <p className="surface mt-8 p-10 text-center text-muted">No harvest is open in {selected} right now.</p>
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