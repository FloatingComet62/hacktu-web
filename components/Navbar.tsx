import Image from "next/image";
import Link from "next/link";
// import GoogleSignInButton from "@/components/GoogleSignInButton";
import { YEAR } from "../app/config";

export default function Navbar({ items }: {
  items: { name: string; link: string }[];
}) {
  return (
    <header className="site-header">
      <div className="site-header-inner page-width">
        <Link className="site-brand" href="/" aria-label="HackTU home">
          <Image
            className="site-brand-logo"
            src="/hacktu.webp"
            alt="Creative Computing Society"
            width={100}
            height={100}
            unoptimized
          />
          <span>HackTU</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {items.map(({ name, link }) => (
            <Link href={`/${link}`} key={link}>{name}</Link>
          ))}
        </nav>
        <div className="site-header-actions">
          <Link className="arcade-button arcade-button--small" href="/#registration">
            Registration <span aria-hidden="true">↓</span>
          </Link>
          {/* <GoogleSignInButton /> */}
        </div>
        <Image
          className="site-mlh-badge"
          src={`https://s3.amazonaws.com/logged-assets/trust-badge/${YEAR}/mlh-trust-badge-${YEAR}-white.svg`}
          alt={`Major League Hacking ${YEAR}`}
          width={393}
          height={688}
          unoptimized
        />
      </div>
    </header>
  );
}
