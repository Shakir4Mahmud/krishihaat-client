import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { Logo } from "./Logo";
import { CROP_CATEGORIES } from "@/lib/constants";

function XLogo({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-forest text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            A fairer route from field to home. Pre-order the harvest you love, straight from the people who grow it.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><XLogo /></a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><Facebook size={16} /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><Instagram size={16} /></a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition hover:bg-white/20 hover:text-white"><Youtube size={16} /></a>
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
          <p>© {new Date().getFullYear()} KrishiHaat. Grown with care, shared fairly.</p>
          <p>Built for farmers, families and the season ahead.</p>
        </div>
      </div>
    </footer>
  );
}
