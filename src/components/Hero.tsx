import "../styles/hero.css";

const HERO_NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "Products", href: "#products" },
  { label: "About Us", href: "#why-us" },
  { label: "Working Hours", href: "#hours" },
  { label: "Location", href: "#find-us" },
];

export default function Hero() {
  return (
    <section className="hero-cinematic" aria-label="Seastar Tradings Overview">
      <div className="hero-bg-media" aria-hidden="true" />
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
            Your Trusted Partner in Marine &amp; Industrial Supplies
          </p>
          <p className="hero-copy">
            SEASTAR TRADINGS is a professional trading and supply company specializing in marine,
            industrial, automotive, and workshop supplies. We are committed to delivering quality
            products, competitive pricing, and reliable sourcing solutions to meet our customers&apos;
            diverse needs.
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
