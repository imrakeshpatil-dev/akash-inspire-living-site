import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import StickyMobileBar from "@/components/StickyMobileBar";
import { siteConfig } from "@/lib/site";
import AuthProvider from "@/components/AuthProvider";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Construction, Interiors & Real Estate in Kalaburagi`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    type: "website"
  },
  alternates: {
    canonical: "/"
  },
  keywords: [
    "Construction company in Kalaburagi",
    "Interior designers in Kalaburagi",
    "Real estate plots in Kalaburagi",
    "Villa construction",
    "Commercial construction"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ivory pb-[72px] text-charcoal md:pb-0">
        <AuthProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
          <StickyMobileBar />
        </AuthProvider>
      </body>
    </html>
  );
}
