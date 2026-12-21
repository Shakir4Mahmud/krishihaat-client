"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BatchCard } from "@/components/batches/BatchCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { ApiErrorState } from "@/components/ui/ApiErrorState";
import { Spinner, SkeletonGrid } from "@/components/ui/Spinner";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";

export function LatestHarvests() {
  const { data, loading, error, reload } = useApi(endpoints.latestBatches);

  if (loading) return <SkeletonGrid count={6} />;
  if (error) {
    return (
      <ApiErrorState
        title="Latest harvests are not in yet"
        message="The harvest service may still be starting. Please try the field note again in a moment."
        onRetry={reload}
      />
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
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6">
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
