import Link from "next/link";
import { Sprout } from "lucide-react";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-5 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
        <Sprout size={30} />
      </span>
      <p className="eyebrow mt-7">404 · Off the field</p>
      <h1 className="mt-3 font-display text-4xl text-forest">This harvest isn&apos;t here</h1>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        The page you were looking for may have moved, or the batch may no longer be available.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/batches" className="btn-ghost">Browse harvests</Link>
      </div>
    </div>
  );
}
