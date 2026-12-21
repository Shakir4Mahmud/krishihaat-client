"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, CalendarDays, Sprout } from "lucide-react";
import { CropImage } from "@/components/ui/CropImage";

const crops = [
  "Himsagar Mango",
  "Bombai Lychee",
  "Pabna Fresh Milk",
  "Bogura Green Chilli",
  "Lalmonirhat Potato",
  "Sundarbans Honey",
  "BARI Tomato",
  "Khagrachhari Pineapple",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const avatars = [
  { initials: "TR", classes: "bg-leaf text-white" },
  { initials: "SK", classes: "bg-gold text-forest" },
  { initials: "MA", classes: "bg-forest text-white" },
  { initials: "+", classes: "border border-line bg-white text-forest" },
];

export function Hero() {
  return (
    <section className="paper-grain relative overflow-hidden border-b border-line">
      <motion.div
        aria-hidden
        animate={{ y: [0, 24, 0], x: [0, 14, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-leaf/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ y: [0, -20, 0], x: [0, -12, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-gold/20 blur-3xl"
      />
      <span
        aria-hidden
        className="hero-watermark pointer-events-none absolute -right-3 top-2 hidden select-none font-display text-[10rem] font-bold leading-none xl:block"
      >
        HARVEST
      </span>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-14 sm:px-5 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:py-24">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-white/80 py-1.5 pl-3 pr-4 text-xs font-bold text-forest shadow-sm backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-leaf" />
            </span>
            Fresh harvests are open for pre-order
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-[clamp(2.5rem,6.5vw,4.7rem)] leading-[1.04] tracking-tight text-balance text-forest"
          >
            Pre-order the harvest,
            <span className="relative block pb-3 italic text-leaf">
              straight from the field.
              <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full">
                <motion.path
                  d="M3 9C60 2 180 2 297 8"
                  fill="none"
                  stroke="#d69b2d"
                  strokeWidth="5"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1, delay: 0.8, ease: "easeInOut" }}
                />
              </svg>
            </span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-muted">
            KrishiHaat connects Bangladeshi families with verified farmer groups.
            Choose the crop you love, reserve your kilograms before harvest, and
            let the farm plan with confidence.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
            <Link href="/batches" className="btn-primary group !px-7 !py-3">
              Explore harvests <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/about" className="btn-secondary !px-7 !py-3">
              How it works
            </Link>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-3.5">
            <div className="flex -space-x-2.5">
              {avatars.map(({ initials, classes }) => (
                <span key={initials} className={`flex h-9 w-9 items-center justify-center rounded-full text-[0.65rem] font-bold ring-2 ring-cream ${classes}`}>
                  {initials}
                </span>
              ))}
            </div>
            <p className="text-sm text-muted">
              <strong className="text-forest">Trusted by families</strong> across 64 districts
            </p>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex divide-x divide-line">
            {[
              ["13", "crop varieties"],
              ["64", "districts covered"],
              ["100%", "pre-ordered"],
            ].map(([value, label], index) => (
              <div key={label} className={index === 0 ? "pr-4 sm:pr-6" : "px-4 sm:px-6"}>
                <p className="font-display text-xl font-bold text-forest sm:text-2xl">{value}</p>
                <p className="mt-0.5 text-xs text-muted">{label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
          className="relative mx-auto mb-5 w-full max-w-[33rem] sm:mb-2"
        >
          <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rotate-[3deg] rounded-[2rem] bg-forest" />

          <div className="relative -rotate-1 overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_35px_80px_-40px_rgba(23,74,50,.65)]">
            <div className="relative">
              <CropImage
                src="/images/products/mango.jpg"
                alt="Fresh Himsagar mangoes ready for pre-order"
                className="aspect-[4/3] w-full object-cover lg:aspect-[16/11]"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-2 text-[0.8rem] font-bold text-forest shadow backdrop-blur">
                <span className="font-display text-[0.95rem] font-bold text-leaf">৳85</span> / kg · Rajshahi
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 px-5 py-4 sm:py-5 sm:pl-28 lg:pl-32">
              <div>
                <p className="eyebrow">Featured this week</p>
                <p className="mt-1 font-display text-xl text-forest">Himsagar Mango</p>
                <p className="text-sm text-muted">Rajshahi · Harvests in 18 days</p>
              </div>
              <span className="badge hidden bg-[#eaf2ea] text-leaf min-[420px]:inline-flex">Open for pre-order</span>
            </div>
          </div>

          <div aria-hidden className="absolute -right-2 -top-12 z-20 hidden h-24 w-24 sm:block lg:-right-6">
            <svg viewBox="0 0 100 100" className="animate-spin-slow h-full w-full">
              <defs>
                <path id="hero-ring" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-forest font-sans text-[9px] font-bold" letterSpacing="2.5">
                <textPath href="#hero-ring">FARM TO HOME • PRE-ORDER FRESH •</textPath>
              </text>
            </svg>
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-forest shadow-lg">
                <Sprout size={20} />
              </span>
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="absolute -left-2 top-14 sm:-left-6 lg:-left-10"
          >
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
                <BadgeCheck size={18} />
              </span>
              <span>
                <span className="block text-xs font-bold text-forest">Verified growers</span>
                <span className="block text-[0.65rem] text-muted">Admin-reviewed groups</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.75, duration: 0.4 }}
            className="absolute -bottom-5 right-3 sm:-right-4 lg:-right-8"
          >
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-3.5 py-2.5 shadow-xl backdrop-blur"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f9eed3] text-gold">
                <CalendarDays size={18} />
              </span>
              <span>
                <span className="block text-xs font-bold text-forest">Harvest in 18 days</span>
                <span className="block text-[0.65rem] text-muted">Himsagar · Rajshahi</span>
              </span>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
            className="absolute -bottom-12 -left-4 hidden sm:block lg:-left-14"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="w-36 -rotate-6 overflow-hidden rounded-2xl border-4 border-white shadow-2xl lg:w-40"
            >
              <CropImage src="/images/products/tomato.jpg" alt="Freshly picked tomatoes" className="aspect-[4/3] w-full object-cover" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <div className="marquee relative overflow-hidden bg-forest py-3.5 text-cream">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center gap-10 pr-10">
              {crops.map((crop) => (
                <span key={crop} className="flex items-center gap-10 whitespace-nowrap font-display text-sm italic tracking-wide text-cream/85">
                  {crop}
                  <Sprout size={15} className="text-gold" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
