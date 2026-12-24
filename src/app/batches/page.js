import { Suspense } from "react";
import { BatchesView, BatchesFallback } from "@/components/batches/BatchesView";

export const metadata = {
  title: "Harvest Batches",
  description: "Search, filter and sort open harvest batches from verified farms.",
};

export default function BatchesPage() {
  return (
    <div>
      <div className="bg-[#07130e] text-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <h1 className="font-display text-5xl font-bold lg:text-7xl">
            Open harvests, <span className="text-[#d4ee7a]">ready to book.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-white/75">
            Search by name, choose a district, and sort by price or harvest date.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <Suspense fallback={<BatchesFallback />}>
          <BatchesView />
        </Suspense>
      </div>
    </div>
  );
}