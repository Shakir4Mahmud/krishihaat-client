import { Suspense } from "react";
import { BatchDetail, BatchDetailFallback } from "@/components/batches/BatchDetail";

export default function BatchDetailPage() {
  return (
    <Suspense fallback={<BatchDetailFallback />}>
      <BatchDetail />
    </Suspense>
  );
}
