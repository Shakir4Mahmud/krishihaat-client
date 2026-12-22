import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Leaf,
  ShieldCheck,
  Sprout,
  Truck,
  Wallet,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="How KrishiHaat works"
          title="Three simple steps from field to home"
          description="A short, transparent path that helps farmers plan and families eat well."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <div key={title} className="step-card surface relative p-7">
              <span className="absolute right-5 top-5 font-display text-4xl text-line">0{index + 1}</span>
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
                <Icon size={22} />
              </span>
              <h3 className="mt-5 font-display text-xl text-forest">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Open now"
              title="Fresh from the field"
              description="These batches are accepting pre-orders right now."
            />
            <Link href="/batches" className="inline-flex items-center gap-1 text-sm font-semibold text-leaf hover:text-forest">
              See all batches <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-10">
            <Suspense fallback={<LatestHarvestsFallback />}>
              <LatestHarvests />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="Why it matters"
          title="A better deal on both sides"
          description="KrishiHaat is built around trust, fairness and a season planned together."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {promises.map(({ icon: Icon, title, text }) => (
            <div key={title} className="promise-card flex gap-4 rounded-2xl bg-white p-6 ring-1 ring-line">
              <Icon size={22} className="mt-0.5 shrink-0 text-gold" />
              <div>
                <h3 className="font-semibold text-forest">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="cta-panel relative overflow-hidden rounded-[2rem] bg-forest px-7 py-14 text-center text-white sm:px-12">
          <div className="absolute -right-16 -top-16 h-60 w-60 rounded-full bg-white/5" />
          <div className="absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-white/5" />
          <p className="eyebrow !text-gold">Ready when you are</p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-4xl">
            Your next meal could start with a farmer&apos;s plan.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-white/70">
            Create a free account, choose your district, and follow every order from reservation to delivery.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/register" className="btn-primary !bg-gold !text-forest hover:!bg-[#e5ad45]">
              Join KrishiHaat
            </Link>
            <Link href="/ai" className="btn-secondary !border-white/40 !text-white hover:!bg-white hover:!text-forest">
              Ask the AI assistant
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
