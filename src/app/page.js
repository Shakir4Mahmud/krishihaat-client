import { Suspense } from "react";
import Link from "next/link";
import { BadgeCheck, Leaf, ShieldCheck, Sprout, Truck, Wallet } from "lucide-react";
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

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">Fresh from the field</h2>
          <Link href="/batches" className="btn-secondary">See all batches</Link>
        </div>
        <div className="mt-10">
          <Suspense fallback={<LatestHarvestsFallback />}>
            <LatestHarvests />
          </Suspense>
        </div>
      </section>

      <section className="bg-[#143d27] text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
          <h2 className="section-title !text-white">Four steps from field to home</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const number = index + 1;

              return (
                <div key={step.title} className="border-t-4 border-[#f2a900] pt-5">
                  <Icon size={32} className="text-[#f2a900]" />
                  <h3 className="mt-4 font-display text-2xl font-bold">{number}. {step.title}</h3>
                  <p className="mt-2 text-white/75">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <h2 className="section-title">A better deal on both sides</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {promises.map((promise) => {
            const Icon = promise.icon;

            return (
              <div key={promise.title} className="surface p-7">
                <Icon size={28} className="text-jam" />
                <h3 className="mt-4 font-display text-xl font-bold text-forest">{promise.title}</h3>
                <p className="mt-2 text-muted">{promise.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f2a900] px-5 py-16 text-center text-[#17261c]">
        <h2 className="section-title !text-[#17261c]">Join this season</h2>
        <p className="mx-auto mt-3 max-w-xl">Create a free account and follow every order until delivery.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/register" className="rounded-lg bg-[#4a1f4e] px-7 py-3 font-bold text-white">Join KrishiHaat</Link>
          <Link href="/ai" className="rounded-lg border-2 border-[#17261c] px-7 py-3 font-bold">Ask the AI assistant</Link>
        </div>
      </section>
    </div>
  );
}