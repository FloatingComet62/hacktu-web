import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { NAVBAR } from "@/app/config";
import TrackSelection from "./TrackSelection";

export const metadata: Metadata = {
  title: "Select a track",
  alternates: { canonical: "/submit" },
  robots: { index: false, follow: true },
};

export default function SubmitPage() {
  return (
    <>
      <Navbar items={NAVBAR} />
      <main className="page-width site-section track-selection" aria-labelledby="selection-title">
        <TrackSelection />
      </main>
    </>
  );
}
