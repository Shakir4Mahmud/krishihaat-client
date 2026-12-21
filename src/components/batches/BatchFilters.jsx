"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CROP_CATEGORIES } from "@/lib/constants";
import { DISTRICTS } from "@/lib/districts";
import { StyledSelect } from "@/components/ui/StyledSelect";

export function BatchFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const pushParams = (mutate) => {
    const params = new URLSearchParams(searchParams.toString());
    mutate(params);
    params.set("page", "1");
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  // Debounced search keeps the URL (and therefore the server query) in sync.
  useEffect(() => {
    const current = searchParams.get("search") || "";
    if (search === current) return undefined;
    const timer = setTimeout(() => {
      pushParams((params) => {
        if (search) params.set("search", search);
        else params.delete("search");
      });
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const hasFilters = ["search", "category", "district", "sort"].some((key) => searchParams.get(key));

  return (
    <div className="surface mb-8 p-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            className="field !pl-10"
            placeholder="Search by batch or crop name…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            aria-label="Search harvest batches"
          />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:w-[38rem]">
          <StyledSelect
            ariaLabel="Filter by category"
            value={searchParams.get("category") || ""}
            options={[
              { value: "", label: "All categories" },
              ...CROP_CATEGORIES.map((category) => ({ value: category, label: category })),
            ]}
            onChange={(event) => pushParams((params) => {
              if (event.target.value) params.set("category", event.target.value);
              else params.delete("category");
            })}
          />

          <StyledSelect
            ariaLabel="Filter by district"
            value={searchParams.get("district") || ""}
            options={[
              { value: "", label: "All districts" },
              ...DISTRICTS.map((district) => ({ value: district, label: district })),
            ]}
            onChange={(event) => pushParams((params) => {
              if (event.target.value) params.set("district", event.target.value);
              else params.delete("district");
            })}
          />

          <StyledSelect
            className="col-span-2 sm:col-span-1"
            ariaLabel="Sort batches"
            value={searchParams.get("sort") || "newest"}
            options={[
              { value: "newest", label: "Newest first" },
              { value: "price-asc", label: "Price: low to high" },
              { value: "price-desc", label: "Price: high to low" },
              { value: "harvest-asc", label: "Harvest date: soonest" },
            ]}
            onChange={(event) => pushParams((params) => params.set("sort", event.target.value))}
          />
        </div>
      </div>

      {hasFilters && (
        <button
          onClick={() => { setSearch(""); router.push(pathname, { scroll: false }); }}
          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-leaf hover:text-forest"
        >
          <RotateCcw size={14} /> Clear all filters
        </button>
      )}
      <p className="mt-3 flex items-center gap-2 text-xs text-muted">
        <SlidersHorizontal size={14} /> Filters run on the server and stay in the URL — reload keeps your view.
      </p>
    </div>
  );
}
