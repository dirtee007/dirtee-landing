
import React from "react";

export default function App() {
  const pageStyle = {
    minHeight: "100vh",
    margin: 0,
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif",
    color: "#f5f5f5",
    background: "linear-gradient(135deg, #0a0a0a 0%, #171717 50%, #7a4a0b 100%)",
  };

  const container = {
    maxWidth: 800,
    margin: "0 auto",
    padding: "80px 16px 32px",
    textAlign: "center",
  };

  const h1 = {
    fontSize: "42px",
    lineHeight: 1.2,
    fontWeight: 900,
    margin: 0,
  };

  const brown = { color: "#d97706" }; // warm brown/gold
  const para = { marginTop: 20, color: "rgba(255,255,255,0.75)" };
  const ctaNote = { marginTop: 24, color: "#f59e0b", fontWeight: 600 };
  const button = {
    marginTop: 16,
    display: "inline-block",
    padding: "12px 20px",
    borderRadius: 14,
    background: "#b45309",
    color: "#111",
    fontWeight: 700,
    textDecoration: "none",
  };

  const section = { padding: "48px 16px", borderTop: "1px solid rgba(255,255,255,0.15)" };
  const footer = { borderTop: "1px solid rgba(255,255,255,0.15)", padding: "24px 16px", textAlign: "center", color: "#d97706" };

  return (
    <div style={pageStyle}>
      {/* Hero */}
      <main style={container} id="top">
        <h1 style={h1}>
          We make
          <br />
          <span style={brown}>custom one-of-a-kind builds</span>
          <br />
          that we test to the limit and film everything as we go along.
        </h1>

        <p style={para}>
          We’re <span style={{ ...brown, fontWeight: 700 }}>Theo &amp; Sacha</span> — two brothers with little modding experience,
          learning everything as we go. Along the way, there will be a bunch of close fellow content creators joining us for the ride.
          We made the biggest decision of our lives purchasing an automotive shop in the heart of Miami, enabling us to produce awesome
          content and builds. Since we were kids, YouTube has been our dream: build, vlog, and share the journey to make people’s days better.
        </p>

        <p style={ctaNote}>If you’re a company looking for product testing and collabs, hit us up.</p>

        <div>
          <a href="#contact" style={button}>Get in Touch</a>
        </div>
      </main>

      {/* Contact */}
      <section id="contact" style={section}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ ...h1, fontSize: 28, color: "#d97706" }}>Contact</h2>
          <p style={para}>For partnerships, collabs, or just to say hi:</p>
          <div style={{ marginTop: 16, color: "rgba(255,255,255,0.85)" }}>
            <p><strong style={brown}>Email</strong>: <a href="mailto:dirteeboys@gmail.com" style={{ color: "#fff" }}>dirteeboys@gmail.com</a></p>
            <p><strong style={brown}>Phone</strong>: <a href="tel:6505090236" style={{ color: "#fff" }}>650-509-0236</a></p>
            <p><strong style={brown}>YouTube</strong>: <a href="https://www.youtube.com/@dirteeboys/featured" target="_blank" rel="noreferrer" style={{ color: "#fff" }}>@dirteeboys</a></p>
            <p><strong style={brown}>Instagram</strong>: <a href="https://www.instagram.com/_volte_/" target="_blank" rel="noreferrer" style={{ color: "#fff" }}>_volte_</a></p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={footer}>
        © {new Date().getFullYear()} DIRTEE. Built by Theo &amp; Sacha.
      </footer>
    </div>
  );
}
