import type { Metadata, Viewport } from "next";
import { Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
});

function resolveSiteUrl(): URL {
  const explicitUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicitUrl) {
    return new URL(explicitUrl);
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProdUrl) {
    return new URL(`https://${vercelProdUrl}`);
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return new URL(`https://${vercelUrl}`);
  }

  return new URL("http://localhost:3000");
}

const SITE_TITLE = "Athalla Farm | Melon Inthanon dari Kebun Keluarga";
const SITE_DESCRIPTION =
  "Kebun keluarga Athalla Farm yang berfokus pada budidaya satu varietas pilihan, Melon Inthanon. Tanyakan ketersediaan panen terbaru melalui WhatsApp.";

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: "Athalla Farm",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: "/images/og-athalla-farm.jpg",
        width: 1200,
        height: 630,
        alt: "Greenhouse Athalla Farm dengan buah Melon Inthanon kuning keemasan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/images/og-athalla-farm.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={sourceSans3.variable}>
      <body>
        <div className="page-shell">
          <a className="skip-link" href="#konten-utama">
            Langsung ke konten utama
          </a>
          <SiteHeader />
          <main id="konten-utama" tabIndex={-1}>
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
