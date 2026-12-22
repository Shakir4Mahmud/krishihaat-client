"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

const STORAGE_KEY = "krishihaat-lang";

const translations = {
  en: {
    "nav.home": "Home",
    "nav.batches": "Harvest Batches",
    "nav.ai": "AI Assistant",
    "nav.about": "About",
    "nav.login": "Login",
    "nav.register": "Register",
    "nav.dashboard": "Dashboard",
    "nav.logout": "Logout",
    "footer.tagline": "A fairer route from field to home. Pre-order the harvest you love, straight from the people who grow it.",
    "home.hero.title": "Pre-order the harvest, straight from the field.",
    "home.hero.subtitle": "KrishiHaat connects Bangladeshi families with verified farmer groups. Choose the crop you love, reserve your kilograms before harvest, and let the farm plan with confidence.",
    "home.hero.explore": "Explore harvests",
    "home.hero.sell": "Sell your harvest",
    "home.steps.title": "Three simple steps from field to home",
    "home.steps.1": "Choose a harvest",
    "home.steps.2": "Pre-order in kg",
    "home.steps.3": "Pay securely",
    "home.steps.4": "Get it delivered after harvest",
    "home.open.title": "Fresh from the field",
    "home.open.desc": "These batches are accepting pre-orders right now.",
    "home.open.seeAll": "See all batches",
    "lang.toggle": "বাংলা",
  },
  bn: {
    "nav.home": "হোম",
    "nav.batches": "ফসলের ব্যাচ",
    "nav.ai": "এআই সহায়ক",
    "nav.about": "আমাদের সম্পর্কে",
    "nav.login": "লগইন",
    "nav.register": "নিবন্ধন",
    "nav.dashboard": "ড্যাশবোর্ড",
    "nav.logout": "লগআউট",
    "footer.tagline": "ক্ষেত থেকে ঘরে — ন্যায্য পথে। যে ফসল ভালোবাসেন, সেটি সরাসরি চাষির কাছ থেকে প্রি-অর্ডার করুন।",
    "home.hero.title": "ফসল প্রি-অর্ডার করুন, সরাসরি মাঠ থেকে।",
    "home.hero.subtitle": "KrishiHaat বাংলাদেশি পরিবারকে যাচাইকৃত চাষি গ্রুপের সাথে সংযুক্ত করে। আপনার পছন্দের ফসল বেছে নিন, ফসল কাটার আগে কেজি রিজার্ভ করুন।",
    "home.hero.explore": "ফসল দেখুন",
    "home.hero.sell": "ফসল বিক্রি করুন",
    "home.steps.title": "মাঠ থেকে ঘরে — তিনটি সহজ ধাপ",
    "home.steps.1": "একটি ফসল বেছে নিন",
    "home.steps.2": "কেজিতে প্রি-অর্ডার",
    "home.steps.3": "নিরাপদ পেমেন্ট",
    "home.steps.4": "ফসল কাটার পর ডেলিভারি",
    "home.open.title": "মাঠ থেকে তাজা",
    "home.open.desc": "এই ব্যাচগুলো এখন প্রি-অর্ডার নিচ্ছে।",
    "home.open.seeAll": "সব ব্যাচ দেখুন",
    "lang.toggle": "English",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (stored === "bn" || stored === "en") {
      Promise.resolve().then(() => setLang(stored));
    }
  }, []);

  const toggle = useCallback(() => {
    setLang((prev) => {
      const next = prev === "en" ? "bn" : "en";
      if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, next);
      return next;
    });
  }, []);

  const t = useCallback((key) => translations[lang]?.[key] ?? translations.en?.[key] ?? key, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}