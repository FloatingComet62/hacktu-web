import { FOOTER_LINKS, HACKATHON_DATE_NO_TIME, HACKATHON_VERSION, SOCIALS } from "@/app/config";

export default function Footer() {
  return (
    <footer id="footer" className="site-footer">
      <div className="page-width">
        <div className="footer-layout">
          <div>
            <h2>HackTU {HACKATHON_VERSION}.0</h2>
            <a href={FOOTER_LINKS.about}>Creative Computing Society</a>
            <address className="footer-contact">
              <strong>Contact us at: <a href="tel:+917388878724">+91 7388878724</a>, <a href="tel:+917821800212">+91 7821800212</a></strong>
              <strong><a href={SOCIALS.mail}>ccs@thapar.edu</a></strong>
            </address>
          </div>
          <nav aria-label="Contact and social media">
            <a href={SOCIALS.mail}>Email</a>
            <a href={SOCIALS.instagram}>Instagram</a>
            <a href={SOCIALS.linkedin}>LinkedIn</a>
            <a href={SOCIALS.discord}>Discord</a>
          </nav>
        </div>
        <div className="footer-meta">
          <p>© {HACKATHON_DATE_NO_TIME.slice(0, 4)} HackTU. All rights reserved.</p>
          <nav aria-label="Policies">
            <a href={FOOTER_LINKS.privacy}>Privacy Policy</a>
            <a href={FOOTER_LINKS.codeofcontact}>Code of Conduct</a>
            <a href={FOOTER_LINKS.termsandconditions}>Terms &amp; Conditions</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
