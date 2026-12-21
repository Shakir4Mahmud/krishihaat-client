import Link from "next/link";
import { ArrowRight, HeartHandshake, Leaf, LineChart, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CropImage } from "@/components/ui/CropImage";
import { CROP_CATEGORIES, CATEGORY_ICONS } from "@/lib/constants";

export const metadata = {
  title: "About",
  description: "Learn how KrishiHaat connects verified farms with families across Bangladesh.",
};

const values = [
  {
    icon: HeartHandshake,
    title: "Fair by design",
    text: "Growers know the demand before they harvest, so they are not forced to sell at the field gate.",
  },
  {
    icon: Users,
    title: "People first",
    text: "Buyer, operator and admin dashboards keep every person informed at the right moment.",
  },
  {
    icon: LineChart,
    title: "Planned harvests",
    text: "Pre-orders turn uncertain demand into a plan for labour, packing and delivery.",
  },
  {
    icon: Leaf,
    title: "Less waste",
    text: "Picking closer to a committed order means fewer crops left unsold or unused.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-line bg-white/60">
        <div className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8 lg:py-20">
          <p className="eyebrow">Our story</p>
          <h1 className="mx-auto mt-4 max-w-3xl font-display text-[clamp(2.2rem,5vw,3.6rem)] leading-tight text-forest">
            A harvest is a promise. KrishiHaat helps us keep it.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-muted">
            We started with a simple observation: farmers carry the risk of the market,
            while families often pay for produce that has travelled too far. Pre-ordering
            changes that. It lets a grower plan and a family know exactly where food came from.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-[1.5rem] border border-line bg-white">
            <CropImage src="/images/products/rice.jpg" alt="Golden rice harvest" className="aspect-[16/10] w-full object-cover" />
          </div>
          <div>
            <SectionHeading
              eyebrow="What we believe"
              title="A shorter, kinder food chain"
              description="KrishiHaat is a place where a crop has a name, a farm has a story, and a family has a choice."
            />
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf"><Icon size={19} /></span>
                  <h3 className="mt-3 font-semibold text-forest">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <SectionHeading
            eyebrow="What you can pre-order"
            title="Six seasons of good food"
            description="From the first mango of summer to aromatic rice in winter, there is always something growing."
            align="center"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CROP_CATEGORIES.map((category) => (
              <Link
                key={category}
                href={`/batches?category=${encodeURIComponent(category)}`}
                className="surface flex items-center gap-4 p-5 transition hover:border-leaf hover:shadow-md"
              >
                <span className="text-2xl">{CATEGORY_ICONS[category]}</span>
                <span className="flex-1 font-semibold text-forest">{category}</span>
                <ArrowRight size={16} className="text-leaf" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 text-center lg:px-8 lg:py-20">
        <h2 className="section-title">Ready to eat with the season?</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">
          Browse the open harvests, reserve your kilograms, and follow the batch all the way home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/batches" className="btn-primary">Browse harvests <ArrowRight size={16} /></Link>
          <Link href="/ai" className="btn-secondary">Ask our AI assistant</Link>
        </div>
      </section>
    </div>
  );
}
