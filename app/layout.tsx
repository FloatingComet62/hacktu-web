import type { Metadata, Viewport } from "next";
import {
  HACKATHON_VERSION,
  ORGANIZER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  VENUE_CITY,
  VENUE_SHORT_NAME,
} from "./config";
import "./globals.css";

const TITLE = `${SITE_NAME} ${HACKATHON_VERSION}.0: MLH Official Hackathon at ${VENUE_SHORT_NAME}, ${VENUE_CITY}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s | ${SITE_NAME} ${HACKATHON_VERSION}.0`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: ORGANIZER_NAME }],
  creator: ORGANIZER_NAME,
  publisher: ORGANIZER_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: TITLE,
    description: SITE_DESCRIPTION,
    url: "/",
    locale: "en_IN",
    // TODO: add a 1200x630 share image (app/opengraph-image.png) for richer link previews.
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#f8edda",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
