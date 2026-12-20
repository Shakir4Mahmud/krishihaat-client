import { Suspense } from "react";
import { BatchesView, BatchesFallback } from "@/components/batches/BatchesView";

export const metadata = {
  title: "Harvest Batches",
  description: "Search, filter and sort open harvest batches from verified farms.",
};

export default function BatchesPage() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="mb-10">
        <p className="eyebrow mb-3">The market</p>
        <h1 className="section-title">Harvest batches open for pre-order</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Every batch is offered by a verified grower group. Search by name, refine by
          district, and sort by the price or harvest date that suits you.
        </p>
      </div>

      <Suspense fallback={<BatchesFallback />}>
        <BatchesView />
      </Suspense>
    </div>
  );
}
