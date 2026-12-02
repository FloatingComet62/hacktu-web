import AboutUs from "@/components/AboutUs";
import FAQs from "@/components/FAQs";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LastYear from "@/components/LastYear";
import Navbar from "@/components/Navbar";
import ReachPatiala from "@/components/ReachPatiala";
import Sponsor from "@/components/Sponsor";
import Tracks from "@/components/Tracks";
import { NAVBAR } from "./config";

export default function Home() {
  return (
    <>
      <Navbar items={NAVBAR} />
      <main>
        <Hero />
        <div className="page-width site-section about-layout">
          <AboutUs />
          <LastYear />
        </div>
        <Tracks />
        <Sponsor />
        <FAQs />
        <ReachPatiala />
      </main>
      <Footer />
    </>
  );
}
