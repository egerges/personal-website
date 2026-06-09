import type { Metadata } from "next";
import { ErrorBoundary } from "react-error-boundary";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";

import "./globals.css";

import { Footer } from "@components/Footer";
import { Navbar } from "@components/Navbar";
import { ErrorFallback } from "@components/ErrorFallback";
import { CookieConsent } from "@components/CookieConsent";
import { GoogleTagManager, GoogleAnalytics } from "@next/third-parties/google";
import { Suspense } from "react";
import Loader from "@/components/Loader";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elio Gerges - Technology Consultant",
  description: `Hey, I'm Elio! I turn code into Experiences.
                Fueled by curiosity, inspired by challenges, and guided by the desire
                to make technology more accessible.
                A Technology Consultant at XP3R exploring strategic solutions and crafting business-focused innovations.`,
};

/**
 * Google Consent Mode v2 defaults. Runs before GTM/GA so every tag starts
 * in a "denied" state until the visitor makes a choice in the cookie banner.
 * Stored choices are re-applied immediately to avoid a consent gap on reload.
 */
const consentDefaults = `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    wait_for_update: 500
  });
  try {
    var stored = JSON.parse(localStorage.getItem('cookie-consent') || 'null');
    if (stored && stored.choices) {
      gtag('consent', 'update', {
        analytics_storage: stored.choices.analytics ? 'granted' : 'denied',
        ad_storage: stored.choices.advertising ? 'granted' : 'denied',
        ad_user_data: stored.choices.advertising ? 'granted' : 'denied',
        ad_personalization: stored.choices.advertising ? 'granted' : 'denied'
      });
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-1039385271790053" />
        <script dangerouslySetInnerHTML={{ __html: consentDefaults }} />
        {/* Google Tag Manager Head Script */}
        <GoogleTagManager gtmId="GTM-5JWFGN9F" />
        <GoogleAnalytics gaId="G-8ZYEDWVYLT" />
      </head>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased min-h-screen bg-ink-950 text-zinc-300 font-sans`}
      >
        {/* <!-- Google Tag Manager (noscript) --> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5JWFGN9F"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        {/* <!-- End Google Tag Manager (noscript) --> */}

        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1039385271790053"
          crossOrigin="anonymous"
        ></script>

        <Navbar />
        <div className="relative w-full max-w-[100vw] overflow-x-hidden bg-ink-950 bg-dot-white/[0.04]">
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Suspense fallback={<Loader />}>{children}</Suspense>
          </ErrorBoundary>
        </div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}
