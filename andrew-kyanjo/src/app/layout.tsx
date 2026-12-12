import type { Metadata, Viewport } from "next";
import { Figtree, IBM_Plex_Mono, Inter } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

/**
 * The Elias hero draws its type from these three families (Inter 900, Figtree 300-600,
 * IBM Plex Mono 400). Registering them here makes them available to the whole site.
 */
const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Andrew Kyanjo",
  },
  description: site.description,
  keywords: [
    "Andrew Kyanjo",
    "Data Engineer",
    "Machine Learning Engineer",
    "Kampala",
    "Uganda",
    "data pipelines",
    "Neo4j",
    "Cypher",
    "PySpark",
    "dbt",
    "Airflow",
    "FastAPI",
    "MLOps",
  ],
  authors: [{ name: site.name, url: site.github }],
  creator: site.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f4f0",
  colorScheme: "light dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${plexMono.variable} ${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
