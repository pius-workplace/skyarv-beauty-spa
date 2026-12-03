import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skyarv Beauty & Spa | Relaxation, Made Personal in Thome, Nairobi",
  description:
    "Make space for you at Skyarv Beauty & Spa in White House, Thome, Nairobi. Explore spa treatments and convenient mobile massage services.",
  openGraph: {
    title: "Skyarv Beauty & Spa | Relaxation, Made Personal",
    description:
      "Your space to pause. Your time to rejuvenate. Spa and mobile wellness experiences in Nairobi.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Calm spa treatment setting",
      },
    ],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "DaySpa",
    name: "Skyarv Beauty & Spa",
    description: "Spa and mobile wellness experiences in Thome, Nairobi.",
    telephone: "+254741174251",
    address: {
      "@type": "PostalAddress",
      streetAddress: "White House, Thome, Thika Road",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5.0",
      reviewCount: "72",
    },
    openingHours: "Mo-Su 00:00-23:59",
  };
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
