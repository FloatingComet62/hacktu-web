import AboutUs from "@/components/AboutUs";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LastYear from "@/components/LastYear";
import Navbar from "@/components/Navbar";
import Prizes from "@/components/Prizes";
import ReachPatiala from "@/components/ReachPatiala";
import Sponsor from "@/components/Sponsor";
import StructuredData from "@/components/StructuredData";
import Timeline from "@/components/Timeline";
import Tracks from "@/components/Tracks";
import { NAVBAR } from "./config";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Navbar items={NAVBAR} />
      <main>
        <Hero />
        <div className="page-width site-section about-layout">
          <AboutUs />
          <LastYear />
        </div>
        <Prizes />
        <Timeline />
        <Tracks />
        <Sponsor />
        <FAQs />
        <ReachPatiala />
      </main>
      <Footer />
    </>
  );
}
