import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import Script from "next/script";
import "./globals.css";
import CookieBanner from "@/components/CookieBanner";

const GA_MEASUREMENT_ID = "AW-18359108026";

export const metadata: Metadata = {
  title: "Platforms Portal - Opérateurs de paris sportifs agréés ANJ",
  metadataBase: new URL("https://www.platformsportal.net"),
  alternates: { canonical: "/" },
  description: "Guide d'information sur les opérateurs de paris sportifs agréés par l'ANJ en France. Site affilié, réservé aux 18 ans et plus.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased felt-texture">
        {/* Google Tag */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              wait_for_update: 500
            });
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}');
            
          `}
        </Script>
        
        {children}
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
