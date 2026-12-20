"use client";

import { useSearchParams } from "next/navigation";
import { BatchCard } from "./BatchCard";
import { BatchFilters } from "./BatchFilters";
import { Pagination } from "./Pagination";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonGrid } from "@/components/ui/Spinner";
import { useApi } from "@/lib/useApi";
import { endpoints } from "@/lib/api";

export function BatchesView() {
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const { data, loading, error } = useApi(`${endpoints.batches}${query ? `?${query}` : ""}`);

  return (
    <>
      <BatchFilters />

      {loading ? (
        <SkeletonGrid count={9} />
      ) : error ? (
        <div className="surface p-8 text-center text-sm text-rose-700">
          {error.message || "Harvest batches could not be loaded."}
        </div>
      ) : !data?.batches?.length ? (
        <EmptyState
          title="No batches match these filters"
          description="Try another category, district or search term — new harvests are added often."
        />
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.batches.map((batch, index) => (
              <BatchCard key={batch._id} batch={batch} index={index} />
            ))}
          </div>
          <Pagination page={data.page} totalPages={data.totalPages} total={data.total} />
        </>
      )}
    </>
  );
}

export function BatchesFallback() {
  return <SkeletonGrid count={9} />;
}
