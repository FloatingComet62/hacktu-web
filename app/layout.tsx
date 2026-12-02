import type { Metadata, Viewport } from "next";
import { HACKATHON_VERSION } from "./config";
import "./globals.css";

export const metadata: Metadata = {
  title: `HackTU ${HACKATHON_VERSION}.0 | Creative Computing Society`,
  description: "HackTU is an MLH Official annual hackathon hosted in Thapar Institute of Engineering and Technology, Patiala.",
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
