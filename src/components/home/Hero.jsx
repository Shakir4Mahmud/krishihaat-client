"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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

const slides = [
  { name: "Mango", bangla: "আম", image: "/images/batches/mango-chapai-nawabganj.jpg" },
  { name: "Rice", bangla: "ধান", image: "/images/batches/rice-natore.jpg" },
  { name: "Honey", bangla: "মধু", image: "/images/batches/honey-satkhira.jpg" },
  { name: "Pineapple", bangla: "আনারস", image: "/images/batches/pineapple-chapai-nawabganj.jpg" },
];

export function Hero() {
  const [slideNumber, setSlideNumber] = useState(0);
  const slide = slides[slideNumber];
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

  // go to the next slide after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      const nextNumber = (slideNumber + 1) % slides.length;
      setSlideNumber(nextNumber);
    }, 5000);

    return () => clearTimeout(timer);
  }, [slideNumber]);

  const seasonCrops = crops.filter((crop) => crop.months.includes(selectedMonth));

  return (
    <section className="border-b border-line">
      <div className="relative h-[92vh] min-h-[640px] overflow-hidden bg-[#07130e] text-white">
        <AnimatePresence>
          <motion.div
            key={slide.name}
            initial={{ clipPath: "circle(0% at 80% 70%)", scale: 1.2 }}
            animate={{ clipPath: "circle(150% at 80% 70%)", scale: 1 }}
            exit={{ opacity: 0.99 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <CropImage src={slide.image} alt={slide.name} width={1280} height={800} className="h-full w-full object-cover" />
          </motion.div>
        </AnimatePresence>

        <div className="absolute inset-0 bg-gradient-to-r from-[#07130e] via-[#07130e]/60 to-transparent" />

        <motion.p
          key={slide.bangla}
          aria-hidden
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="absolute right-[4%] top-[10%] text-[22vw] font-bold leading-tight text-transparent lg:text-[17rem]"
          style={{ WebkitTextStroke: "2px #d4ee7a" }}
        >
          {slide.bangla}
        </motion.p>

        <div className="absolute bottom-36 left-0 right-0 mx-auto max-w-7xl px-5 lg:px-8">
          <h1 className="font-display text-5xl font-bold leading-[1.05] lg:text-8xl">
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} className="block">
              Book the harvest
            </motion.span>
            <motion.span initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2 }} className="block text-[#d4ee7a]">
              before it is picked.
            </motion.span>
          </h1>
          <Link href="/batches" className="mt-8 inline-block rounded-full bg-[#d4ee7a] px-9 py-4 font-bold text-[#07130e]">
            Browse harvests
          </Link>
          <Link href="/register" className="ml-3 mt-4 inline-block rounded-full border border-white/70 px-9 py-4 font-bold">
            Sell your harvest
          </Link>
        </div>

        <div className="absolute bottom-8 left-0 right-0 mx-auto grid max-w-7xl grid-cols-4 gap-3 px-5 lg:px-8">
          {slides.map((item, index) => (
            <button key={item.name} onClick={() => setSlideNumber(index)} className="text-left text-sm font-bold">
              {item.name}
              <span className="mt-2 block h-[3px] bg-white/25">
                {index === slideNumber && (
                  <motion.span initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: 5, ease: "linear" }} className="block h-full bg-[#d4ee7a]" />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-forest">What is being harvested?</h2>

        <div className="mt-5 grid grid-cols-4 gap-2 sm:grid-cols-6 lg:grid-cols-12">
          {months.map((month, index) => {
            let monthStyle = "surface text-muted";
            if (index === selectedMonth) {
              monthStyle = "bg-[#0f2a1f] text-[#d4ee7a]";
            }

            return (
              <button key={month} onClick={() => setSelectedMonth(index)} aria-pressed={index === selectedMonth} className={`rounded-lg py-3 font-bold ${monthStyle}`}>
                {month}
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {seasonCrops.map((crop) => (
            <Link key={crop.name} href={`/batches?search=${encodeURIComponent(crop.name)}`} className="rounded-full bg-[#1f6b3a] px-5 py-2 font-bold text-white">
              {crop.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}