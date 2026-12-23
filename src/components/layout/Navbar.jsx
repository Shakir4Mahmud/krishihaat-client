"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { ChevronDown, LayoutDashboard, LogOut, Menu, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import { Logo } from "./Logo";
import { useAuth } from "@/lib/auth-context";
import { useLanguage } from "@/lib/language-context";
import { useTheme } from "@/lib/theme-context";
import { initials } from "@/lib/format";
import { CropImage } from "@/components/ui/CropImage";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, signOut } = useAuth();
  const { t, toggle: toggleLang } = useLanguage();
  const { theme, toggle: toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/batches", label: t("nav.batches") },
    { href: "/ai", label: t("nav.ai") },
    { href: "/about", label: t("nav.about") },
  ];

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleLogout = async () => {
    await signOut();
    setMenuOpen(false);
    toast.success("Signed out");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-cream/95 backdrop-blur-md">
      <nav className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-2 text-sm font-medium transition-colors ${
                isActive(link.href) ? "text-forest" : "text-muted hover:text-forest"
              }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute -bottom-[1px] left-0 h-[2px] w-full rounded-full bg-gold" />
              )}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
  <button onClick={toggleTheme} className="btn-ghost !px-3 !py-2" aria-label="Toggle theme">
    {theme === "dark" ? "☀" : "☾"}
  </button>
  <button onClick={toggleLang} className="btn-ghost !px-3 !py-2">
    {t("lang.toggle")}
  </button>
  {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((value) => !value)}
                className="flex items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3 transition hover:border-leaf"
              >
                {user.image ? (
                  <CropImage src={user.image} alt={user.name} className="h-8 w-8 rounded-full object-cover" />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-leaf text-xs font-bold text-white">
                    {initials(user.name)}
                  </span>
                )}
                <span className="max-w-[110px] truncate text-sm font-semibold text-forest">{user.name}</span>
                <ChevronDown size={15} className="text-muted" />
              </button>
              {menuOpen && (
                <div className="absolute right-0 top-12 w-60 overflow-hidden rounded-xl border border-line bg-white p-2 shadow-xl">
                  <div className="border-b border-line px-3 py-2">
                    <p className="truncate text-sm font-semibold text-forest">{user.name}</p>
                    <p className="mt-1 text-xs text-muted">{user.email}</p>
                    <span className="badge mt-2 bg-[#eaf2ea] text-leaf capitalize">{user.role}</span>
                  </div>
                  <Link
                    href={`/dashboard/${user.role}`}
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-ink hover:bg-cream"
                  >
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-700 hover:bg-rose-50"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-ghost !px-5">{t("nav.login")}</Link>
              <Link href="/register" className="btn-primary !px-5">{t("nav.register")}</Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-forest md:hidden"
          onClick={() => setMobileOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-line bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-sm font-medium ${isActive(link.href) ? "bg-cream text-forest" : "text-muted"}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 flex gap-2 border-t border-line pt-4">
              {isAuthenticated ? (
                <>
                  <Link href={`/dashboard/${user.role}`} className="btn-primary flex-1" onClick={() => setMobileOpen(false)}>
                    <LayoutDashboard size={16} /> Dashboard
                  </Link>
                  <button className="btn-ghost" onClick={handleLogout}><LogOut size={16} /></button>
                </>
              ) : (
                <>
                  <Link href="/login" className="btn-ghost flex-1" onClick={() => setMobileOpen(false)}>{t("nav.login")}</Link>
                  <Link href="/register" className="btn-primary flex-1" onClick={() => setMobileOpen(false)}>{t("nav.register")}</Link>
                </>
              )}
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn-ghost" onClick={toggleTheme}>{theme === "dark" ? "☀ Light" : "☾ Dark"}</button>
              <button className="btn-ghost" onClick={toggleLang}>{t("lang.toggle")}</button>
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-muted"><Sparkles size={14} /> Fresh from the field, fair for the farmer.</p>
          </div>
        </div>
      )}
    </header>
  );
}
