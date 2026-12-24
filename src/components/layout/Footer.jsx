"use client";

import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { CurrentYear } from "./CurrentYear";
import { CROP_CATEGORIES } from "@/lib/constants";
import { useLanguage } from "@/lib/language-context";

function SocialLogo({ kind, size = 16 }) {
  const common = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true };
  if (kind === "x") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
      </svg>
    );
  }
  if (kind === "facebook") {
    return (
      <svg {...common} fill="currentColor">
        <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V9.9H7.4V13h2.7v8h3.4Z" />
      </svg>
    );
  }
  if (kind === "instagram") {
    return (
      <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg {...common} fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 6 3-6 3V9Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer() {
  const { t } = useLanguage();
  return (
   <footer className="mt-auto overflow-hidden bg-[#07130e] text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
<p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
  {t("footer.tagline")}
</p>
          <div className="mt-6 flex gap-3">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><SocialLogo kind="x" /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><SocialLogo kind="facebook" /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><SocialLogo kind="instagram" /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><SocialLogo kind="youtube" /></a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold text-white">Explore</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/batches" className="hover:text-white">Harvest Batches</Link></li>
            <li><Link href="/ai" className="hover:text-white">AI Assistant</Link></li>
            <li><Link href="/about" className="hover:text-white">How it works</Link></li>
            <li><Link href="/register" className="hover:text-white">Sell your harvest</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold text-white">Crop categories</h3>
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {CROP_CATEGORIES.map((category) => (
              <li key={category}>
                <Link href={`/batches?category=${encodeURIComponent(category)}`} className="hover:text-white">
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-bold text-white">Talk to us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex items-start gap-3"><Mail size={16} className="mt-0.5 shrink-0 text-gold" /> hello@krishihaat.test</li>
            <li className="flex items-start gap-3"><Phone size={16} className="mt-0.5 shrink-0 text-gold" /> +880 1700 000 000</li>
            <li className="flex items-start gap-3"><MapPin size={16} className="mt-0.5 shrink-0 text-gold" /> Green Road, Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-5 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© <CurrentYear /> KrishiHaat. Grown with care, shared fairly.</p>
          <p>Built for farmers, families and the season ahead.</p>
        </div>
      </div>
      <p aria-hidden="true" className="select-none text-center font-display text-[19vw] font-bold leading-none text-[#d4ee7a]/15">
  KrishiHaat
</p>
    </footer>
  );
}
