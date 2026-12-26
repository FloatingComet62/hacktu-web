import type { Metadata } from "next";
import InfoDocument from "@/components/InfoDocument";
import content from "@/routes/Howa2_info";

export const metadata: Metadata = {
  title: content.title,
  description: content.summary,
  alternates: { canonical: "/howa2" },
};

export default function Howa2Page() {
  return <InfoDocument content={content} />;
}
