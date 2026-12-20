import { Suspense } from "react";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Toaster } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const metadata = {
  title: {
    default: "KrishiHaat — Pre-order the harvest, straight from the farm",
    template: "%s | KrishiHaat",
  },
  description:
    "Pre-order upcoming harvests from verified Bangladeshi farmer groups. Fair prices for farmers, fresh produce for your home.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <a href="#main-content" className="skip-link">Skip to content</a>
        <AuthProvider>
          <Suspense fallback={<div className="h-16 border-b border-line bg-white/80" />}>
            <Navbar />
          </Suspense>
          <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
          <Footer />
          <Toaster richColors position="top-center" closeButton />
        </AuthProvider>
      </body>
    </html>
  );
}
