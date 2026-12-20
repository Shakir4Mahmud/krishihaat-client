"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BatchCard } from "@/components/batches/BatchCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner, SkeletonGrid } from "@/components/ui/Spinner";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";

export function LatestHarvests() {
  const { data, loading, error } = useApi(endpoints.latestBatches);

  if (loading) return <SkeletonGrid count={6} />;
  if (error) {
    return (
      <div className="surface p-8 text-center text-sm text-muted">
        Latest harvests could not be loaded. The server may still be starting.
      </div>
    );
  }
  if (!data?.length) {
    return (
      <EmptyState
        title="No harvests are open yet"
        description="Farmers are preparing the next season. Check back soon."
      />
    );
  }

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((batch, index) => (
          <BatchCard key={batch._id} batch={batch} index={index} />
        ))}
      </div>
      <div className="mt-10 text-center">
        <Link href="/batches" className="btn-secondary">
          Browse every harvest <ArrowRight size={16} />
        </Link>
      </div>
    </>
  );
}

export function LatestHarvestsFallback() {
  return <Spinner label="Fetching the newest harvests" />;
}
