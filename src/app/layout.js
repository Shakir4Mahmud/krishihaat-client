import { Suspense } from "react";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { LanguageProvider } from "@/lib/language-context";
import { ThemeProvider } from "@/lib/theme-context";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: "KrishiHaat",
  title: {
    default: "KrishiHaat — Pre-order the harvest, straight from the farm",
    template: "%s | KrishiHaat",
  },
  description:
    "Pre-order upcoming harvests from verified Bangladeshi farmer groups. Fair prices for farmers, fresh produce for your home.",
  keywords: [
    "KrishiHaat",
    "farm to home",
    "harvest pre-order",
    "Bangladesh produce",
    "verified farmers",
  ],
  openGraph: {
    type: "website",
    locale: "en_BD",
    url: "/",
    siteName: "KrishiHaat",
    title: "KrishiHaat — Pre-order the harvest, straight from the farm",
    description:
      "Reserve fresh produce by the kilo from verified Bangladeshi grower groups before harvest.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KrishiHaat — Pre-order the harvest",
    description: "Fresh produce, fair prices, and a harvest planned with real orders.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
<AuthProvider>
  <ThemeProvider>
    <LanguageProvider>
      <Suspense fallback={<div className="h-16 border-b border-line bg-white/80" />}>
        <Navbar />
      </Suspense>
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
      <Toaster richColors position="top-center" closeButton />
    </LanguageProvider>
  </ThemeProvider>
</AuthProvider>
      </body>
    </html>
  );
}
