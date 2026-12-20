import { SkeletonGrid } from "@/components/ui/Spinner";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
      <div className="skeleton mb-5 h-4 w-28 rounded-full" />
      <div className="skeleton mb-9 h-10 w-2/3 max-w-xl rounded-lg" />
      <SkeletonGrid count={6} />
    </div>
  );
}
