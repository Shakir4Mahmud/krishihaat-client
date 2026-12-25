"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, LogOut, Menu, Moon, Sun, X } from "lucide-react";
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
    { href: "/calendar", label: "Calendar" },
    { href: "/districts", label: "Districts" },
    { href: "/about", label: t("nav.about") },
  ];

  const isActive = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleLogout = async () => {
    await signOut();
    setMenuOpen(false);
    setMobileOpen(false);
    toast.success("Signed out");
    router.push("/");
  };

  let themeIcon = <Moon size={18} />;
  if (theme === "dark") {
    themeIcon = <Sun size={18} />;
  }

  // profile picture, or the first letters of the name
  let avatar = null;
  if (isAuthenticated) {
    if (user.image) {
      avatar = (
        <CropImage src={user.image} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
      );
    } else {
      avatar = (
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jam text-sm font-bold text-white">
          {initials(user.name)}
        </span>
      );
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream">
      <nav className="mx-auto flex h-[74px] max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        <div className="hidden items-center gap-1 xl:flex">
          {links.map((link) => {
            let linkStyle = "text-muted hover:text-forest";
            if (isActive(link.href)) {
              linkStyle = "bg-gold/25 text-forest";
            }

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-lg px-4 py-2 text-sm font-semibold ${linkStyle}`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
          <button onClick={toggleTheme} className="btn-ghost !px-3 !py-2" aria-label="Toggle theme">
            {themeIcon}
          </button>
          <button onClick={toggleLang} className="btn-ghost !px-3 !py-2">
            {t("lang.toggle")}
          </button>

          {isAuthenticated ? (
            <div className="relative">
              <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Open user menu">
                {avatar}
              </button>

              {menuOpen && (
                <div className="surface absolute right-0 top-14 w-60 p-2 shadow-xl">
                  <div className="border-b border-line px-3 py-2">
                    <p className="truncate text-sm font-semibold text-forest">{user.name}</p>
                    <p className="truncate text-xs text-muted">{user.email}</p>
                    <span className="badge mt-2 bg-gold/25 capitalize text-forest">{user.role}</span>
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
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-700 hover:bg-rose-50"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login" className="btn-ghost">{t("nav.login")}</Link>
              <Link href="/register" className="btn-primary">{t("nav.register")}</Link>
            </>
          )}
        </div>

        <button
          className="rounded-lg p-2 text-forest xl:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-line bg-cream px-5 py-4 xl:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => {
              let linkStyle = "text-muted";
              if (isActive(link.href)) {
                linkStyle = "bg-gold/25 text-forest";
              }

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-semibold ${linkStyle}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="mt-3 flex gap-2 border-t border-line pt-4">
            {isAuthenticated ? (
              <>
                {avatar}
                <Link
                  href={`/dashboard/${user.role}`}
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary flex-1"
                >
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="btn-ghost" aria-label="Logout">
                  <LogOut size={16} />
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)} className="btn-ghost flex-1">
                  {t("nav.login")}
                </Link>
                <Link href="/register" onClick={() => setMobileOpen(false)} className="btn-primary flex-1">
                  {t("nav.register")}
                </Link>
              </>
            )}
          </div>

          <div className="mt-3 flex gap-2">
            <button onClick={toggleTheme} className="btn-ghost" aria-label="Toggle theme">{themeIcon}</button>
            <button onClick={toggleLang} className="btn-ghost">{t("lang.toggle")}</button>
          </div>
        </div>
      )}
    </header>
  );
}