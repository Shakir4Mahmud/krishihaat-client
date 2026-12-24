import { Suspense } from "react";
import Link from "next/link";
import { BadgeCheck, Leaf, ShieldCheck, Sprout, Truck, Wallet } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Hero } from "@/components/home/Hero";
import { LatestHarvests, LatestHarvestsFallback } from "@/components/home/LatestHarvests";

const steps = [
  {
    icon: Sprout,
    title: "Choose a harvest",
    text: "Browse open batches with the farm, district and harvest date up front.",
  },
  {
    icon: Wallet,
    title: "Pre-order in kg",
    text: "Reserve by the kilo and lock the price before harvest.",
  },
  {
    icon: ShieldCheck,
    title: "Pay securely",
    text: "Complete payment through SSLCommerz in BDT.",
  },
  {
    icon: Truck,
    title: "Get it delivered after harvest",
    text: "Your operator dispatches the batch and you track it to your door.",
  },
];

const promises = [
  { icon: BadgeCheck, title: "Verified growers", text: "Every operator is reviewed by our admin team." },
  { icon: ShieldCheck, title: "Fair, fixed pricing", text: "No market-day surprises — you know the price today." },
  { icon: Leaf, title: "Less food waste", text: "Harvest planning starts with real, committed orders." },
];

export default function HomePage() {
  return (
    <div>
      <Hero />

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-title">Fresh from the field</h2>
            <Link href="/batches" className="btn-secondary !rounded-full">See all batches</Link>
          </div>
        </Reveal>
        <div className="mt-12">
          <Suspense fallback={<LatestHarvestsFallback />}>
            <LatestHarvests />
          </Suspense>
        </div>
      </section>

      <section className="bg-[#07130e] text-white">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <h2 className="section-title !text-white">Four steps from field to home</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const number = index + 1;
              const delay = index * 0.15;

              return (
                <Reveal key={step.title} delay={delay}>
                  <div className="h-full rounded-3xl border border-white/15 p-7 transition duration-300 hover:-translate-y-2 hover:border-[#d4ee7a] hover:bg-white/5">
                    <p className="font-display text-7xl font-bold text-[#d4ee7a]">{number}</p>
                    <Icon size={28} className="mt-8" />
                    <h3 className="mt-4 font-display text-2xl font-bold">{step.title}</h3>
                    <p className="mt-2 text-white/70">{step.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <h2 className="section-title">A better deal on both sides</h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {promises.map((promise, index) => {
            const Icon = promise.icon;
            const delay = index * 0.15;

            return (
              <Reveal key={promise.title} delay={delay}>
                <div className="surface h-full !rounded-3xl p-8 transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
                  <Icon size={36} className="text-leaf" />
                  <h3 className="mt-6 font-display text-2xl font-bold text-forest">{promise.title}</h3>
                  <p className="mt-3 text-muted">{promise.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-5 pb-24 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#d4ee7a] px-6 py-20 text-center text-[#07130e]">
            <h2 className="font-display text-5xl font-bold lg:text-7xl">Join this season.</h2>
            <p className="mx-auto mt-4 max-w-xl">Create a free account and follow every order until delivery.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="rounded-full bg-[#07130e] px-8 py-4 font-bold text-white">Join KrishiHaat</Link>
              <Link href="/ai" className="rounded-full border-2 border-[#07130e] px-8 py-4 font-bold">Ask the AI assistant</Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}