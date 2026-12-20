import { Sprout } from "lucide-react";
import Link from "next/link";

export function EmptyState({ title, description, action, href }) {
  return (
    <div className="surface flex flex-col items-center px-6 py-16 text-center">
      <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf2ea] text-leaf">
        <Sprout size={26} />
      </span>
      <h3 className="font-display text-xl text-forest">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{description}</p>
      {action && href && (
        <Link href={href} className="btn-primary mt-6">{action}</Link>
      )}
    </div>
  );
}
