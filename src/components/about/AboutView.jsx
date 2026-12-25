"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { CropImage } from "@/components/ui/CropImage";
import { Reveal } from "@/components/ui/Reveal";

const oldChain = ["Farmer", "Local trader", "Wholesaler", "City depot", "Retailer", "You"];
const newChain = ["Farmer", "You"];

const steps = [
  { title: "A farm posts its harvest", text: "A verified farmer group shares the crop, price and harvest date." },
  { title: "You book by the kilo", text: "Choose your quantity and pay through SSLCommerz." },
  { title: "The crop grows and is picked", text: "The farm already knows how much is wanted." },
  { title: "It reaches your door", text: "Follow your order until it is delivered." },
];

const categories = [
  { name: "Fruit", image: "/images/batches/mango-rajshahi.jpg" },
  { name: "Vegetable", image: "/images/batches/brinjal-gazipur.jpg" },
  { name: "Rice & Grain", image: "/images/batches/rice-natore.jpg" },
  { name: "Fish", image: "/images/batches/fish-rajbari.jpg" },
  { name: "Honey & Dairy", image: "/images/batches/honey-satkhira.jpg" },
  { name: "Spice", image: "/images/batches/chilli-bogra.jpg" },
];

export function AboutView() {
  const [useKrishiHaat, setUseKrishiHaat] = useState(false);

  let chain = oldChain;
  let message = "Many hands in between. The farmer gets less and you pay more.";
  if (useKrishiHaat) {
    chain = newChain;
    message = "One direct order. A fairer price for both sides.";
  }

  return (
    <div>
      <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-[#07130e] text-white">
        <motion.div initial={{ scale: 1.3 }} animate={{ scale: 1 }} transition={{ duration: 6 }} className="absolute inset-0">
          <CropImage src="/images/batches/rice-natore.jpg" alt="Ripe rice in Natore" width={1280} height={800} className="h-full w-full object-cover opacity-40" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative mx-auto max-w-5xl px-5 py-20 text-center">
          <h1 className="font-display text-5xl font-bold leading-tight lg:text-8xl">
            A harvest is a <span className="text-[#d4ee7a]">promise.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/80">
            Farmers carry the risk and families pay for food that travelled too far. KrishiHaat lets both plan together, before the harvest.
          </p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24 text-center">
        <h2 className="section-title">See what changes</h2>
        <div className="mt-8 inline-flex rounded-full border border-line p-1">
          <button onClick={() => setUseKrishiHaat(false)} aria-pressed={!useKrishiHaat} className={`rounded-full px-6 py-3 font-bold ${useKrishiHaat ? "text-muted" : "bg-[#07130e] text-white"}`}>
            Old way
          </button>
          <button onClick={() => setUseKrishiHaat(true)} aria-pressed={useKrishiHaat} className={`rounded-full px-6 py-3 font-bold ${useKrishiHaat ? "bg-[#d4ee7a] text-[#07130e]" : "text-muted"}`}>
            With KrishiHaat
          </button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {chain.map((name, index) => (
            <motion.div key={`${useKrishiHaat}-${name}`} initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.15 }} className="flex items-center gap-3">
              {index > 0 && <span className="text-2xl text-leaf">→</span>}
              <span className="surface !rounded-full px-6 py-4 font-display text-lg font-bold text-forest shadow-lg">{name}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-muted">{message}</p>
      </section>

      <section className="bg-[#07130e] py-24 text-white">
        <div className="mx-auto max-w-4xl px-5">
          <h2 className="section-title text-center !text-white">How it works</h2>
          <div className="relative mt-14 space-y-10">
            <motion.div initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: 2 }} className="absolute bottom-0 left-6 top-0 w-[2px] origin-top bg-[#d4ee7a]" />
            {steps.map((step, index) => (
              <Reveal key={step.title}>
                <div className="relative flex gap-6">
                  <span className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#d4ee7a] font-display text-xl font-bold text-[#07130e]">{index + 1}</span>
                  <div className="flex-1 rounded-3xl border border-white/15 p-6 transition hover:translate-x-2 hover:border-[#d4ee7a]">
                    <h3 className="font-display text-2xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-white/70">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24">
        <h2 className="section-title text-center">What you can pre-order</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 0.1}>
              <Link href={`/batches?category=${encodeURIComponent(category.name)}`} className="group relative block h-72 overflow-hidden rounded-3xl">
                <CropImage src={category.image} alt={category.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-[#07130e] to-transparent p-6 font-display text-3xl font-bold text-white">
                  {category.name}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 pb-24">
        <Reveal>
          <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-[#d4ee7a] px-6 py-16 text-center text-[#07130e]">
            <h2 className="font-display text-4xl font-bold lg:text-6xl">Eat with the season.</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/batches" className="rounded-full bg-[#07130e] px-8 py-4 font-bold text-white">Browse harvests</Link>
              <Link href="/ai" className="rounded-full border-2 border-[#07130e] px-8 py-4 font-bold">Ask our AI assistant</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}