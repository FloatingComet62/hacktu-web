import { HACKATHON_VERSION } from "@/app/config";

export default function AboutUs() {
  return (
    <section id="aboutus" aria-labelledby="about-title">
      <h2 id="about-title" className="section-title">About HackTU</h2>
      <div className="about-copy">
        <p>
          Creative Computing Society is back with <strong>HackTU {HACKATHON_VERSION}.0</strong>,
          our flagship offline hackathon at Thapar Institute of Engineering and Technology, Patiala.
        </p>
        <p>
          Whether you&apos;re a seasoned developer or new to hackathons, team up,
          brainstorm ideas, and build solutions for real-world problems.
        </p>
      </div>
    </section>
  );
}
