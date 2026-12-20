import { Suspense } from "react";
import { BatchManage, BatchManageFallback } from "@/components/dashboard/operator/BatchManage";

export const metadata = {
  title: "Manage Harvest Batch",
};

export default function BatchManagePage() {
  return (
    <Suspense fallback={<BatchManageFallback />}>
      <BatchManage />
    </Suspense>
  );
}
