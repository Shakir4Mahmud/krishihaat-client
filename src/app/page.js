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
import { CropImage } from "@/components/ui/CropImage";
import { LatestHarvests, LatestHarvestsFallback } from "@/components/home/LatestHarvests";

const steps = [
  {
    icon: Sprout,
    title: "Pick a harvest",
    text: "Browse open batches with the farm, district and harvest date up front.",
  },
  {
    icon: Wallet,
    title: "Pre-order your share",
    text: "Reserve by the kilo and pay securely. The price is locked before harvest.",
  },
  {
    icon: Truck,
    title: "Receive it fresh",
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
      <section className="paper-grain relative overflow-hidden border-b border-line">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:py-24">
          <div>
            <p className="eyebrow mb-5 flex items-center gap-2">
              <span className="h-px w-8 bg-gold" /> Farm to home, responsibly
            </p>
            <h1 className="font-display text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.04] tracking-tight text-balance text-forest">
              Pre-order the harvest,
              <span className="block text-leaf">straight from the field.</span>
            </h1>
            <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted">
              KrishiHaat connects Bangladeshi families with verified farmer groups.
              Choose the crop you love, reserve your kilograms before harvest, and
              let the farm plan with confidence.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/batches" className="btn-primary !px-7 !py-3">
                Explore harvests <ArrowRight size={17} />
              </Link>
              <Link href="/about" className="btn-secondary !px-7 !py-3">
                How it works
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted">
              <span><strong className="text-forest">13</strong> crop varieties</span>
              <span><strong className="text-forest">64</strong> districts covered</span>
              <span><strong className="text-forest">100%</strong> pre-ordered</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[3rem] bg-[#e5eddf] blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white shadow-[0_30px_80px_-45px_rgba(23,74,50,.7)]">
              <CropImage
                src="/images/products/mango.jpg"
                alt="Fresh Himsagar mangoes ready for pre-order"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="flex items-center justify-between gap-4 px-6 py-5">
                <div>
                  <p className="eyebrow">Featured this week</p>
                  <p className="mt-1 font-display text-xl text-forest">Himsagar Mango</p>
                  <p className="text-sm text-muted">Rajshahi · Harvests in 18 days</p>
                </div>
                <span className="badge bg-[#eaf2ea] text-leaf">Open for pre-order</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rotate-[-3deg] rounded-xl border border-line bg-white px-4 py-3 shadow-lg sm:block">
              <p className="eyebrow !text-gold">Field note</p>
              <p className="mt-1 text-xs font-semibold text-forest">Picked with care, planned with you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <SectionHeading
          eyebrow="How KrishiHaat works"
          title="Three simple steps from field to home"
          description="A short, transparent path that helps farmers plan and families eat well."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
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
