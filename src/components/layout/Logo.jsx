import Link from "next/link";
import { Leaf } from "lucide-react";

export function Logo({ compact = false, light = false }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="KrishiHaat home">
      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${light ? "bg-white/15 text-white" : "bg-forest text-white"}`}>
        <Leaf size={19} strokeWidth={2.2} />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.22rem] font-bold tracking-tight ${light ? "text-white" : "text-forest"}`}>
          Krishi<span className={light ? "text-[#c9e2cd]" : "text-leaf"}>Haat</span>
        </span>
        {!compact && (
          <span className={`mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] ${light ? "text-white/60" : "text-muted"}`}>
            Farm to home
          </span>
        )}
      </span>
    </Link>
  );
}
