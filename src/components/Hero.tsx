import Image from "next/image";
import "../styles/hero.css";

const HERO_NAV_LINKS = [
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#why-us" },
  { label: "Working Hours", href: "#hours" },
  { label: "Location", href: "#find-us" },
];

export default function Hero() {
  return (
    <section className="hero-cinematic" aria-label="SEASTAR TRADINGS Overview">
      <div className="hero-bg-media" aria-hidden="true">
        <Image
          src="/assets/images/hero-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-bg-img"
        />
      </div>
      <div className="hero-bg-overlay" aria-hidden="true" />

      <nav className="hero-mobile-nav" aria-label="Mobile Quick Navigation">
        {HERO_NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} className="hero-mobile-nav-link">
            {link.label}
          </a>
        ))}
      </nav>

      <div className="hero-content-wrap">
        <div className="hero-content-inner">
          <h1 className="hero-heading">SEASTAR TRADINGS</h1>
          <p className="hero-tagline">
            Your Trusted Partner in Marine, Industrial &amp; Automotive Supplies
          </p>
          <p className="hero-copy">
            SEASTAR TRADINGS is a professional trading and supply company based in Ras Tanura,
            Saudi Arabia, specializing in marine, industrial, automotive, and workshop supplies. We
            deliver quality tools, safety equipment, electrical supplies, bearings, fasteners, PVC
            pipes, and paints at competitive prices with reliable service and prompt quotations.
          </p>

          <div className="hero-cta-group">
            <a href="#products" className="hero-btn-primary">
              Explore Products
            </a>
            <a href="#contact" className="hero-btn-secondary">
              Request a Quotation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
