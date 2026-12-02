"use client";

import { useRef, useState, useEffect, FormEvent, KeyboardEvent } from "react";

interface ProductItem {
  category: string;
  image: string;
  alt: string;
  ariaLabel: string;
}

const PRODUCTS: ProductItem[] = [
  {
    category: "Lubricants",
    image: "/assets/images/lubricants.jpg",
    alt: "Lubricants and motor oils",
    ariaLabel: "Request quote for Lubricants",
  },
  {
    category: "Bearings",
    image: "/assets/images/bearings.jpg",
    alt: "Industrial stainless steel bearings",
    ariaLabel: "Request quote for Bearings",
  },
  {
    category: "Tools",
    image: "/assets/images/tools.jpg",
    alt: "Hand tools and workshop equipment",
    ariaLabel: "Request quote for Tools",
  },
  {
    category: "Marine Equipments",
    image: "/assets/images/marine-equipment.jpg",
    alt: "Marine propeller and marine bulkhead light",
    ariaLabel: "Request quote for Marine equipment",
  },
  {
    category: "Electrical Supplies",
    image: "/assets/images/electrical.jpg",
    alt: "Electrical contactors, breakers, and wires",
    ariaLabel: "Request quote for Electrical",
  },
  {
    category: "Fasteners",
    image: "/assets/images/fasteners.jpg",
    alt: "Stainless steel bolts, nuts, and washers",
    ariaLabel: "Request quote for Fasteners",
  },
  {
    category: "Paints&Coatings",
    image: "/assets/images/paints.jpg",
    alt: "Industrial and marine paints with brush",
    ariaLabel: "Request quote for Paints",
  },
  {
    category: "Automotive spare parts",
    image: "/assets/images/car-spare-parts.png",
    alt: "Automotive brake disc, pads, filters, and spark plugs",
    ariaLabel: "Request quote for Car spare parts",
  },
  {
    category: "PVC pipes & fittings",
    image: "/assets/images/pvc-pipes.jpg",
    alt: "Industrial PVC pipes and plumbing fittings",
    ariaLabel: "Request quote for PVC pipes and fittings",
  },
  {
    category: "Safety Equipments",
    image: "/assets/images/safety-items.jpg",
    alt: "Personal protective equipment safety helmet, goggles, gloves, and vest",
    ariaLabel: "Request quote for Safety items",
  },
];

const WORKING_HOURS = [
  { day: "Monday", time: "8:00 AM – 5:00 PM", closed: false },
  { day: "Tuesday", time: "8:00 AM – 5:00 PM", closed: false },
  { day: "Wednesday", time: "8:00 AM – 5:00 PM", closed: false },
  { day: "Thursday", time: "8:00 AM – 5:00 PM", closed: false },
  { day: "Friday", time: "Closed", closed: true },
  { day: "Saturday", time: "8:00 AM – 5:00 PM", closed: false },
  { day: "Sunday", time: "8:00 AM – 5:00 PM", closed: false },
];

type FeedbackState =
  | { type: "idle" }
  | { type: "error"; message: string }
  | { type: "success"; name: string };

export default function SeastarLanding() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [products, setProducts] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ type: "idle" });

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredProducts = PRODUCTS.filter((item) =>
    item.category.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
      return next;
    });
  };

  const contactSectionRef = useRef<HTMLElement>(null);
  const productsFieldRef = useRef<HTMLTextAreaElement>(null);

  const selectCategory = (category: string) => {
    setProducts((prev) => {
      const current = prev.trim();
      if (!current) {
        return `${category}: `;
      }
      if (!current.toLowerCase().includes(category.toLowerCase())) {
        return `${current}\n${category}: `;
      }
      return prev;
    });

    contactSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => {
      const el = productsFieldRef.current;
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    }, 450);
  };

  const handleCardKeyDown = (e: KeyboardEvent<HTMLElement>, category: string) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectCategory(category);
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedProducts = products.trim();

    if (!trimmedName || !trimmedEmail || !trimmedProducts) {
      setFeedback({
        type: "error",
        message: "Please fill in your name, email address, and the products you need.",
      });
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setFeedback({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback({ type: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          products: trimmedProducts,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setFeedback({
          type: "error",
          message: data.error || "Failed to send your request. Please try again.",
        });
        return;
      }

      setFeedback({
        type: "success",
        name: trimmedName,
      });

      setName("");
      setEmail("");
      setPhone("");
      setProducts("");
    } catch {
      setFeedback({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Header */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand" aria-label="Seastar Tradings Home">
            <img src="/assets/logo.png" alt="Sea Star Trading Logo" className="brand-logo" />
            <span className="brand-name">SEASTAR TRADINGS</span>
          </a>
          <nav className="header-nav" aria-label="Primary Navigation">
            <a href="#products" className="header-link">
              Products
            </a>
            <a href="#why-us" className="header-link">
              Commitment
            </a>
            <a href="#hours" className="header-link">
              Hours
            </a>
            <a href="#contact" className="header-cta">
              Get a quote
            </a>
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            >
              {isDark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="container">
            <h1 className="hero-title">SEASTAR TRADINGS</h1>
            <p className="hero-subtitle">
              Your Trusted Partner in Marine &amp; Industrial Supplies
            </p>
            <p className="hero-description">
              SEASTAR TRADINGS is a professional trading and supply company specializing in marine, industrial, automotive, and workshop supplies. We are committed to delivering quality products, competitive pricing, and reliable sourcing solutions to meet our customers&apos; diverse needs.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn-primary-link">
                Request a quotation
              </a>
              <a href="#products" className="btn-secondary-link">
                Browse products
              </a>
            </div>
          </div>
        </section>

        {/* What We Supply Section */}
        <section id="products" className="section">
          <div className="container">
            <h2 className="section-title">OUR PRODUCTS &amp; SERVICES</h2>
            <p className="section-lead">
              Comprehensive Supply Solutions — We offer a wide range of products, including:
            </p>

            <div className="products-toolbar">
              <div className="products-search-wrap">
                <input
                  type="search"
                  className="products-search"
                  placeholder="Search products (e.g. Bearings, Tools, Marine)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search products"
                />
              </div>
              <span className="products-hint">Click any item to add it to your quote</span>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map((item) => (
                  <article
                    key={item.category}
                    className="product-card"
                    data-category={item.category}
                    tabIndex={0}
                    role="button"
                    aria-label={item.ariaLabel}
                    onClick={() => selectCategory(item.category)}
                    onKeyDown={(e) => handleCardKeyDown(e, item.category)}
                  >
                    <div className="product-image-wrap">
                      <img src={item.image} alt={item.alt} loading="lazy" />
                    </div>
                    <h3 className="product-label">{item.category}</h3>
                  </article>
                ))}
              </div>
            ) : (
              <p className="products-empty">
                No products matched &ldquo;{searchQuery}&rdquo;.{" "}
                <button
                  type="button"
                  className="products-clear-btn"
                  onClick={() => setSearchQuery("")}
                >
                  Show all products
                </button>
              </p>
            )}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why-us" className="section">
          <div className="container">
            <h2 className="section-title">OUR COMMITMENT</h2>
            <p className="section-lead">
              Quality, Reliability &amp; Customer Satisfaction — We focus on quality assurance, competitive pricing, prompt quotations, and timely delivery, ensuring dependable service and long-term customer relationships.
            </p>

            <div className="pillars-list">
              <div className="pillar-item">
                <h3 className="pillar-title">Quality products</h3>
                <p className="pillar-desc">
                 We source high-quality, reliable products designed to perform efficiently even in demanding working environments.
                </p>
              </div>

              <div className="pillar-item">
                <h3 className="pillar-title">Competitive prices</h3>
                <p className="pillar-desc">
                We offer competitive prices across all product categories, with flexible pricing options for bulk orders.
                </p>
              </div>

              <div className="pillar-item">
                <h3 className="pillar-title">Reliable service</h3>
                <p className="pillar-desc">
We prioritize quick quotations, clear communication, and timely delivery to ensure a smooth and dependable customer experience.
                </p>
              </div>
            </div>

            <p className="section-lead" style={{ marginTop: "1.5rem", fontWeight: 600 }}>
              Our Promise: Your Reliable Partner for Quality Supplies and Professional Service.
            </p>
          </div>
        </section>

        {/* Working Hours Section */}
        <section id="hours" className="section">
          <div className="container">
            <h2 className="section-title">Working hours</h2>
            <p className="section-lead">
             We are available during the following business hours. Feel free to contact us or visit our office during these times.
            </p>

            <div className="hours-table" role="table" aria-label="Working Hours">
              {WORKING_HOURS.map((row) => (
                <div key={row.day} className="hours-row" role="row">
                  <span className="hours-day" role="cell">
                    {row.day}
                  </span>
                  <span className={`hours-time${row.closed ? " is-closed" : ""}`} role="cell">
                    {row.time}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Find Us Section */}
        <section id="find-us" className="section">
          <div className="container">
            <h2 className="section-title">Find us</h2>
            <p className="section-lead">
              3450 Al Amir Muhammad Ibn Abdul Aziz, Ad Danah, Ras Tanura 32817, Saudi Arabia
            </p>

            <div className="map-box">
              <iframe
                className="map-iframe"
                title="Seastar Tradings Location Map"
                src="https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s26.706788,50.0645255!6i16!3m1!1sen!5m1!1sen"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" ref={contactSectionRef} className="section contact-section">
          <div className="container">
            <h2 className="section-title section-title-muted">Contact us</h2>
            <p className="section-lead">
      Tell us what you’re looking for, and our team will provide you with a competitive quotation tailored to your requirements.
            </p>

            <div className="contact-details">
              <div className="contact-item">
                <span className="contact-label">PHONE</span>
                <a href="tel:+966502902860" className="contact-value">
                  +966 50 290 2860
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-label">EMAIL</span>
                <a href="mailto:info@seastartradings.com" className="contact-value">
                  info@seastartradings.com
                </a>
              </div>
              <div className="contact-item">
                <span className="contact-label">ADDRESS</span>
                <p className="contact-value">
                  3437, 10 STREET,
                  <br />
                  Ad Danah District, 6810,
                  <br />
                  Ras Tanurah, 32817, Kingdom of Saudi Arabia
                </p>
              </div>
            </div>

            <form id="quote-form" className="quote-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="customer-name" className="sr-only">
                  Your name
                </label>
                <input
                  type="text"
                  id="customer-name"
                  name="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customer-email" className="sr-only">
                  Email address
                </label>
                <input
                  type="email"
                  id="customer-email"
                  name="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="customer-phone" className="sr-only">
                  Phone number
                </label>
                <input
                  type="tel"
                  id="customer-phone"
                  name="phone"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label htmlFor="customer-products" className="sr-only">
                  Products and quantities you need
                </label>
                <textarea
                  ref={productsFieldRef}
                  id="customer-products"
                  name="products"
                  rows={4}
                  placeholder="Products and quantities you need"
                  value={products}
                  onChange={(e) => setProducts(e.target.value)}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-submit" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Request"}
                </button>
              </div>

              {feedback.type !== "idle" && (
                <div
                  id="form-feedback"
                  className={`form-feedback ${feedback.type === "success" ? "is-success" : "is-error"}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback.type === "error" ? (
                    feedback.message
                  ) : (
                    <>
                      Thank you, <strong>{feedback.name}</strong>! Your quotation request has been sent to{" "}
                      <strong>info@seastartradings.com</strong>.
                    </>
                  )}
                </div>
              )}
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <p className="footer-text">
            &copy; {currentYear} Seastar Trading. Your one-stop shop for industrial &amp; marine supplies.
          </p>
        </div>
      </footer>

      {showScrollTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </>
  );
}
