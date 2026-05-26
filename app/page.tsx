"use client";

import Image from "next/image";

const navLinks = ["Home", "Collections", "About", "Contact"];

const categories = [
  { num: "01", name: "Women's Perfumes", img: "/img1.png" },
  { num: "02", name: "Men's Perfumes", img: "/img2.png" },
  { num: "03", name: "Body Collection", img: "/img3.png" },
  { num: "04", name: "Hair Mist", img: "/img4.png" },
  { num: "05", name: "Makeup", img: "/img5.png" },
];

const stripItems = [
  "Women's Perfume",
  "Men's Perfume",
  "Body Collection",
  "Hair Mist",
  "Makeup",
  "Luxury Gifting",
];

export default function Home() {
  return (
    <main className="home-page">
      <header className="home-header">
        <div className="home-brand">
          Amani <span>Wishes</span>
        </div>

        <div className="nav-links-wrap">
          {navLinks.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
              {item}
            </a>
          ))}
        </div>

        <a href="#collections" className="nav-btn">
          Shop Now
        </a>
      </header>

      <div className="home-strip" style={{ marginTop: "64px" }}>
        <div className="strip-track">
          {[...stripItems, ...stripItems].map((item, i) => (
            <span key={`${item}-${i}`} className="strip-item">
              {item}
              <span className="strip-dot" />
            </span>
          ))}
        </div>
      </div>

      <section id="home" className="hero-section">
        <Image
          src="/hero.png"
          alt="Amani Wishes"
          fill
          className="hero-bg-img"
          priority
          style={{ objectFit: "cover", objectPosition: "top center" }}
        />
      </section>

      

      <section id="collections" className="collections-section">
        

        <div className="category-grid">
          {categories.map((cat) => (
            <a key={cat.num} href="/collections" className="cat-card">
              <div className="cat-card-img">
                <Image
                  src={cat.img}
                  alt={cat.name}
                  fill
                  style={{ objectFit: "cover" }}
                />
                <div className="cat-card-overlay">
                  <span className="cat-card-overlay-label">Explore</span>
                </div>
              </div>
              <div className="cat-card-body">
                <p className="cat-num">{cat.num}</p>
                <h3>{cat.name}</h3>
                <span className="cat-link">View collection →</span>
                <div className="cat-card-teal-dot" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="about" className="about-section">
        <div className="about-wrap">
          <div className="about-left">
            <p className="about-eyebrow">About Amani Wishes</p>
            <h2>Soft luxury with timeless elegance</h2>
            <p>
              Amani Wishes combines luxury perfume-inspired scents with feminine
              beauty essentials designed to feel elegant, soft, and
              unforgettable. Every collection is curated for women who love
              confidence, sophistication, and modern luxury.
            </p>
            <a href="#collections" className="btn-outline-gold">
              Discover More
            </a>
          </div>

          <div className="about-right">
            <Image
              src="/logo.png"
              alt="Amani Wishes"
              width={220}
              height={140}
              className="about-logo"
            />
            <p>Since the beginning</p>
          </div>
        </div>
      </section>

      <footer id="contact" className="home-footer">
  <div className="footer-brand">Amani Wishes</div>

  <div className="footer-links">
    <a
      href="https://www.instagram.com/amani.wishes6"
      target="_blank"
      rel="noopener noreferrer"
      className="footer-link"
    >
      Instagram
    </a>

    <a
      href="https://wa.me/96181023772"
      target="_blank"
      rel="noopener noreferrer"
      className="footer-link"
    >
      WhatsApp
    </a>

    <a href="#about" className="footer-link">
      About
    </a>
  </div>

  <p>© 2026 Amani Wishes. All rights reserved.</p>
</footer>
    </main>
  );
}