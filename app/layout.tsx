import type { Metadata } from "next";
import { Toaster } from "sonner";
import "./globals.css";
import { Providers } from "./providers";
import { OfflineToast } from "@/components/offline/OfflineToast";
import { InstallPrompt } from "@/components/offline/InstallPrompt";

export const metadata: Metadata = {
  metadataBase: new URL("https://citifix.betteriligancity.org"),
  title: {
    default: "CitiFIX BetterIligan - Report Infrastructure Issues",
    template: "%s | CitiFIX BetterIligan",
  },
  description: "Civic reporting platform for Iligan City infrastructure issues",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CitiFIX",
  },
  openGraph: {
    siteName: "CitiFIX BetterIligan",
    locale: "en_PH",
    type: "website",
    url: "https://citifix.betteriligancity.org",
  },
  twitter: {
    card: "summary_large_image",
  },
  facebook: {
    appId: "1036061575471786",
  },
  other: {
    "fb:app_id": "1036061575471786",
    "og:logo": "https://citifix.betteriligancity.org/icon.svg",
    "theme-color": "#2563eb",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <OfflineToast />
        <Providers>
          {children}
        </Providers>
        <InstallPrompt />
        <Toaster className="max-md:hidden" position="bottom-right" richColors />
        <Toaster className="md:hidden" position="top-center" richColors />
      </body>
    </html>
  );
}
