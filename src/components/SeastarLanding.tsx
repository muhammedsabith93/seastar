"use client";

import { useRef, useState, useEffect, FormEvent, KeyboardEvent } from "react";
import Image from "next/image";
import Navbar from "./Navbar";
import Hero from "./Hero";

interface ProductItem {
  category: string;
  image: string;
  width: number;
  height: number;
  alt: string;
  ariaLabel: string;
}

const PRODUCTS: ProductItem[] = [
  {
    category: "Lubricants",
    image: "/assets/images/lubricants.jpg",
    width: 1200,
    height: 896,
    alt: "Industrial and marine lubricants, engine oils, and greases from SEASTAR TRADINGS",
    ariaLabel: "Request quote for Lubricants",
  },
  {
    category: "Bearings",
    image: "/assets/images/bearings.jpg",
    width: 1000,
    height: 667,
    alt: "Industrial stainless steel bearings supplied by SEASTAR TRADINGS",
    ariaLabel: "Request quote for Bearings",
  },
  {
    category: "Tools & Workshop Equipment",
    image: "/assets/images/tools.jpg",
    width: 740,
    height: 740,
    alt: "Industrial hand tools and workshop equipment from SEASTAR TRADINGS",
    ariaLabel: "Request quote for Tools and Workshop Equipment",
  },
  {
    category: "Marine Supplies",
    image: "/assets/images/marine-equipment.jpg",
    width: 978,
    height: 648,
    alt: "Marine supplies, vessel propeller, and marine bulkhead light",
    ariaLabel: "Request quote for Marine Supplies",
  },
  {
    category: "Electrical Supplies",
    image: "/assets/images/electrical.jpg",
    width: 896,
    height: 1200,
    alt: "Electrical contactors, circuit breakers, and industrial cables",
    ariaLabel: "Request quote for Electrical Supplies",
  },
  {
    category: "Fasteners",
    image: "/assets/images/fasteners.jpg",
    width: 1024,
    height: 1024,
    alt: "Stainless steel bolts, nuts, washers, and industrial fasteners",
    ariaLabel: "Request quote for Fasteners",
  },
  {
    category: "Paints & Coatings",
    image: "/assets/images/paints.jpg",
    width: 1024,
    height: 1024,
    alt: "Industrial and marine protective paints, coatings, and brush",
    ariaLabel: "Request quote for Paints and Coatings",
  },
  {
    category: "Automotive Supplies",
    image: "/assets/images/car-spare-parts.png",
    width: 632,
    height: 316,
    alt: "Automotive spare parts including brake disc, pads, filters, and spark plugs",
    ariaLabel: "Request quote for Automotive Supplies",
  },
  {
    category: "PVC Pipes & Fittings",
    image: "/assets/images/pvc-pipes.jpg",
    width: 815,
    height: 600,
    alt: "Industrial PVC pipes, valves, and plumbing fittings",
    ariaLabel: "Request quote for PVC Pipes and Fittings",
  },
  {
    category: "Safety Equipment",
    image: "/assets/images/safety-items.jpg",
    width: 463,
    height: 451,
    alt: "Personal protective safety equipment: helmet, goggles, gloves, and vest",
    ariaLabel: "Request quote for Safety Equipment",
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
  const [showSplash, setShowSplash] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState>({ type: "idle" });

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
    const fadeTimer = setTimeout(() => {
      if (!window.location.hash) {
        window.scrollTo(0, 0);
      }
      setSplashFading(true);
    }, 500);
    const hideTimer = setTimeout(() => setShowSplash(false), 850);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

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
  const productsTrackRef = useRef<HTMLDivElement>(null);

  const scrollProducts = (direction: "prev" | "next") => {
    const track = productsTrackRef.current;
    if (!track) return;
    const step = 300;
    track.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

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
      {showSplash && (
        <div className={`splash-screen ${splashFading ? "is-fading" : ""}`} aria-hidden="true">
          <div className="splash-content">
            <Image
              src="/assets/splash-logo.png"
              alt="SEASTAR TRADINGS Logo"
              width={120}
              height={88}
              priority
              className="splash-logo"
            />
            <p className="splash-title">SEASTAR TRADINGS</p>
            <div className="splash-loader">
              <div className="splash-loader-bar" />
            </div>
          </div>
        </div>
      )}

      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <main id="top">
        <Hero />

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
              <div className="products-carousel-wrap">
                <button
                  type="button"
                  className="carousel-nav-btn carousel-prev"
                  onClick={() => scrollProducts("prev")}
                  aria-label="Scroll products left"
                >
                  ‹
                </button>
                <div ref={productsTrackRef} className="products-grid">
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
                        <Image
                          src={item.image}
                          alt={item.alt}
                          width={item.width}
                          height={item.height}
                          sizes="(max-width: 640px) 80vw, 280px"
                          loading="lazy"
                        />
                      </div>
                      <div className="product-card-body">
                        <h3 className="product-label">{item.category}</h3>
                        <p className="product-card-desc">{item.alt}</p>
                        <span className="product-card-btn">Request Quote</span>
                      </div>
                    </article>
                  ))}
                </div>
                <button
                  type="button"
                  className="carousel-nav-btn carousel-next"
                  onClick={() => scrollProducts("next")}
                  aria-label="Scroll products right"
                >
                  ›
                </button>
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
                title="SEASTAR TRADINGS Location Map"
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
                  3450 Al Amir Muhammad Ibn Abdul Aziz,
                  <br />
                  Ad Danah, Ras Tanura 32817,
                  <br />
                  Saudi Arabia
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
            &copy; {currentYear} SEASTAR TRADINGS. Your trusted partner for marine, industrial,
            automotive &amp; workshop supplies in Ras Tanura, Saudi Arabia.{" "}
            <a href="#products" style={{ color: "inherit", textDecoration: "underline" }}>
              Browse Products
            </a>{" "}
            |{" "}
            <a href="#contact" style={{ color: "inherit", textDecoration: "underline" }}>
              Request a Quote
            </a>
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
