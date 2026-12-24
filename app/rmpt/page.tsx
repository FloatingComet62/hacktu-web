import type { Metadata } from "next";
import InfoDocument from "@/components/InfoDocument";
import content from "@/routes/RMPT_info";

export const metadata: Metadata = {
  title: content.title,
  description: content.summary,
  alternates: { canonical: "/rmpt" },
};

export default function RmptPage() {
  return <InfoDocument content={content} />;
}
