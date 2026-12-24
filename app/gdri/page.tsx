import type { Metadata } from "next";
import InfoDocument from "@/components/InfoDocument";
import content from "@/routes/GDRI_info";

export const metadata: Metadata = {
  title: content.title,
  description: content.summary,
  alternates: { canonical: "/gdri" },
};

export default function GdriPage() {
  return <InfoDocument content={content} />;
}
