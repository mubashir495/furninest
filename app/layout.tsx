import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://luxafurniture.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Luxa Furniture | Luxury Beds, Sofas & Dining Furniture",
    template: "%s | Luxa Furniture",
  },
  description:
    "Discover premium handcrafted furniture at Luxa Furniture. Explore luxury dining tables, elegant sofas, bespoke beds, and contemporary home furniture collections.",
  keywords: [
    "Luxa Furniture",
    "luxury furniture",
    "dining tables",
    "sofas",
    "luxury beds",
    "home furniture",
    "modern furniture",
    "dining chairs",
  ],
  authors: [{ name: "Luxa Furniture" }],
  creator: "Luxa Furniture",
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Luxa Furniture",
    title: "Luxa Furniture | Luxury Beds, Sofas & Dining Furniture",
    description:
      "Discover premium handcrafted furniture at Luxa Furniture. Explore luxury dining tables, elegant sofas, bespoke beds, and contemporary home furniture collections.",
    locale: "en_PK",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Luxa Furniture Logo",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Luxa Furniture | Luxury Beds, Sofas & Dining Furniture",
    description:
      "Discover premium handcrafted furniture at Luxa Furniture. Explore luxury dining tables, elegant sofas, bespoke beds, and contemporary home furniture collections.",
    images: ["/logo.png"],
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
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness"],
      "@id": `${siteUrl}/#organization`,
      name: "Luxa Furniture",
      legalName: "Luxa Furniture Ltd",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.png`,
      },
      image: `${siteUrl}/logo.png`,
      description:
        "Luxa Furniture is a UK furniture retailer offering luxury beds, sofas, dining furniture and contemporary home furnishings.",
      email: "support@luxafurniture.com",
      telephone: "+44-7398-178902",
      priceRange: "££-£££",
      sameAs: [
        "https://www.facebook.com/luxafurnitureuk",
        "https://www.instagram.com/luxafurnitureuk",
        "https://www.pinterest.com/luxafurnitureuk",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+44-7398-178902",
          email: "support@luxafurniture.com",
          contactType: "customer service",
          areaServed: ["GB", "PK"],
          availableLanguage: ["English"],
          hoursAvailable: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "09:00",
            closes: "19:00",
          },
        },
      ],
      address: {
        "@type": "PostalAddress",
        streetAddress: "85 Great Portland Street",
        addressLocality: "London",
        postalCode: "W1W 7LT",
        addressCountry: "GB",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Luxa Furniture",
      inLanguage: "en-GB",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/#homepage`,
      url: siteUrl,
      name: "Luxa Furniture | Luxury Beds, Sofas & Dining Furniture",
      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },
      about: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en-GB",
      primaryImageOfPage: `${siteUrl}/logo.png`,
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider>
          <AuthProvider>
            {children}
            <Toaster position="top-center" richColors closeButton />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
