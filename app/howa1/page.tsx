import type { Metadata } from "next";
import InfoDocument from "@/components/InfoDocument";
import content from "@/routes/Howa1_info";

export const metadata: Metadata = {
  title: content.title,
  description: content.summary,
  alternates: { canonical: "/howa1" },
};

export default function Howa1Page() {
  return <InfoDocument content={content} />;
}
