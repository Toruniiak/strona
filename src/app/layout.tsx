import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Azonera.pl — Next Generation MMORPG | Open Tibia Server",
    template: "%s | Azonera.pl",
  },
  description:
    "Experience the next generation of Open Tibia. Real Map, Canary 15.x, Mid Rate MMORPG with premium features, epic bosses, and a massive community.",
  keywords: [
    "Azonera",
    "Open Tibia",
    "MMORPG",
    "OT Server",
    "Canary 15.x",
    "Real Map",
    "Mid Rate",
    "Free MMORPG",
    "Browser Game",
    "RPG",
    "Online Game",
    "Tibia",
  ],
  authors: [{ name: "Azonera Team" }],
  creator: "Azonera Team",
  publisher: "Azonera.pl",
  metadataBase: new URL("https://azonera.pl"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://azonera.pl",
    siteName: "Azonera.pl",
    title: "Azonera.pl — Next Generation MMORPG",
    description:
      "Experience the next generation of Open Tibia. Real Map, Canary 15.x, Mid Rate MMORPG with premium features.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Azonera.pl — Next Generation MMORPG",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Azonera.pl — Next Generation MMORPG",
    description:
      "Experience the next generation of Open Tibia. Real Map, Canary 15.x, Mid Rate MMORPG.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Azonera.pl",
    description:
      "Next Generation Open Tibia MMORPG with Real Map, Canary 15.x, and Mid Rate progression.",
    genre: ["MMORPG", "RPG", "Fantasy"],
    gamePlatform: "PC",
    applicationCategory: "Game",
    operatingSystem: "Windows, Linux, macOS, Android, iOS",
    url: "https://azonera.pl",
    publisher: {
      "@type": "Organization",
      name: "Azonera.pl",
      url: "https://azonera.pl",
      logo: {
        "@type": "ImageObject",
        url: "https://azonera.pl/logo.png",
      },
      sameAs: [
        "https://discord.gg/azonera",
        "https://facebook.com/azonera",
        "https://youtube.com/azonera",
      ],
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "EUR",
      description: "Free to play with optional premium features",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.8",
      ratingCount: "2450",
      bestRating: "5",
    },
  };

  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="bg-[#0B0D10] text-[#F9FAFB] antialiased font-sans"
        style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
