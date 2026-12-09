import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Public_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import BottomNav from "./components/layout/BottomNav";
import { AuthProvider } from "./components/auth/AuthProvider";
import {
  BASE_URL,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_NAME,
  SOCIAL_IMAGE,
} from "./lib/seo";

const arabicFont = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s | Femora",
  },
  description: DEFAULT_DESCRIPTION,
  keywords: [
    "Femora",
    "الحمل",
    "الحمل أسبوعًا بأسبوع",
    "متابعة الحمل",
    "تطور الجنين",
    "مراحل الحمل",
    "أعراض الحمل",
    "نصائح الحمل",
    "الأمومة",
  ],
  authors: [{ name: "Femora" }],
  creator: "Femora",
  publisher: "Femora",
  applicationName: "Femora",
  category: "health",
  referrer: "strict-origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: { canonical: BASE_URL },
  openGraph: {
    type: "website",
    locale: "ar_EG",
    url: BASE_URL,
    siteName: "Femora",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [SOCIAL_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={arabicFont.variable + " " + publicSans.variable + " h-full antialiased"}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- Material Symbols is not available through next/font/google. */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,400,0,0&display=block"
        />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": `${BASE_URL}/#organization`,
                  name: SITE_NAME,
                  url: BASE_URL,
                },
                {
                  "@type": "WebSite",
                  "@id": `${BASE_URL}/#website`,
                  name: SITE_NAME,
                  url: BASE_URL,
                  description: DEFAULT_DESCRIPTION,
                  inLanguage: "ar",
                  publisher: { "@id": `${BASE_URL}/#organization` },
                },
              ],
            }),
          }}
        />

        <AuthProvider>
          <div className="hidden md:block"><Header /></div>
          {children}
          <div className="md:hidden"><BottomNav /></div>
        </AuthProvider>
      </body>
    </html>
  );
}
