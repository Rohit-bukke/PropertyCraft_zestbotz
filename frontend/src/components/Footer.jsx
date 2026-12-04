import React from "react";
import { 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  MessageCircle, 
  ShieldCheck, 
  Clock, 
  ArrowUp,
  Scale,
  Calendar
} from "lucide-react";

export default function Footer({ onOpenSiteVisit, onOpenCalculator }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer style={{
      backgroundColor: "#F8FAFC",
      color: "#64748B",
      borderTop: "1px solid #E2E8F0",
      padding: "3.5rem 0 2rem",
      fontSize: "0.88rem"
    }}>
      <div className="container-custom">
        <div className="row g-4 mb-4">
          {/* Brand & Address */}
          <div className="col-12 col-md-6 col-lg-3">
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.65rem",
              marginBottom: "0.85rem"
            }}>
              <div style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                background: "var(--gold-gradient)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FFFFFF",
                fontFamily: "var(--font-serif)",
                fontWeight: 800,
                fontSize: "1.15rem",
                boxShadow: "0 2px 6px rgba(197, 154, 39, 0.25)",
                flexShrink: 0
              }}>
                PK
              </div>
              <div style={{
                fontFamily: "var(--font-sans)",
                fontSize: "1.35rem",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#0F172A"
              }}>
                Property<span style={{ color: "var(--gold-primary)" }}>Kraft</span>
              </div>
            </div>

            <p style={{ color: "#475569", fontSize: "0.84rem", lineHeight: 1.6, marginBottom: "1rem" }}>
              Premier Real Estate Advisory specializing in Wave City and the NH-24 / Delhi-Meerut Expressway growth corridor. Official direct channel partner for Tier-1 builders.
            </p>

            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.3rem 0.7rem",
              borderRadius: "100px",
              backgroundColor: "#FEF3C7",
              border: "1px solid #FDE68A",
              color: "#92400E",
              fontSize: "0.74rem",
              fontWeight: 600
            }}>
              <ShieldCheck size={14} color="#B45309" />
              <span>UP RERA: UPRERAAGT12490</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-3">
            <h4 style={{ color: "#0F172A", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1rem", marginBottom: "1rem" }}>
              Featured Projects
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <li>
                <a href="#properties-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  Jade County (3 & 4 BHK Luxury)
                </a>
              </li>
              <li>
                <a href="#properties-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  Gaur NYC Residences (2, 3 & 4 BHK)
                </a>
              </li>
              <li>
                <a href="#properties-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  Karyan Trevana & Gulshan Empire
                </a>
              </li>
              <li>
                <a href="#properties-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  SKA Divine & SKA Imperia
                </a>
              </li>
              <li>
                <a href="#properties-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  Wave City Residential Plots (125–1000 Sq. Yd.)
                </a>
              </li>
            </ul>
          </div>

          {/* Tools & Services */}
          <div className="col-12 col-sm-6 col-md-6 col-lg-3">
            <h4 style={{ color: "#0F172A", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1rem", marginBottom: "1rem" }}>
              PropTech Tools & Advisory
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.55rem" }}>
              <li>
                <button 
                  onClick={onOpenCalculator} 
                  style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", padding: 0, textAlign: "left", fontSize: "0.85rem" }}
                >
                  Home Loan EMI Calculator
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenCalculator} 
                  style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", padding: 0, textAlign: "left", fontSize: "0.85rem" }}
                >
                  Wave City 5-Year ROI Simulator
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onOpenSiteVisit(null)} 
                  style={{ background: "none", border: "none", color: "#475569", cursor: "pointer", padding: 0, textAlign: "left", fontSize: "0.85rem" }}
                >
                  Schedule Guided VIP Site Visit
                </button>
              </li>
              <li>
                <a href="#township-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  4,500-Acre Master Township Plan
                </a>
              </li>
              <li>
                <a href="#why-us-section" style={{ color: "#475569", textDecoration: "none", fontSize: "0.85rem" }}>
                  0% Brokerage Allotment Guarantee
                </a>
              </li>
            </ul>
          </div>

          {/* Physical Office & Contact */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 style={{ color: "#0F172A", fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1rem", marginBottom: "1rem" }}>
              Township Headquarters
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", fontSize: "0.85rem" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                <MapPin size={16} color="var(--gold-primary)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span style={{ color: "#475569" }}>19 E, NH 24, Opposite Veridia, Sector 2, Wave City, Ghaziabad, UP 201001</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Phone size={15} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                <a href="tel:+917678118972" style={{ color: "#0F172A", textDecoration: "none", fontWeight: 700 }}>
                  +91 76781 18972
                </a>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Mail size={15} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                <a href="mailto:info@fairdealwavecity.com" style={{ color: "#475569", textDecoration: "none" }}>
                  info@fairdealwavecity.com
                </a>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Clock size={15} color="var(--gold-primary)" style={{ flexShrink: 0 }} />
                <span style={{ color: "#475569" }}>Open 7 Days: 9:30 AM – 7:30 PM</span>
              </div>

              <div className="mt-1">
                <a
                  href="https://maps.google.com/?q=Fairdeal%20Wave%20City,%20NH%2024,%20VERIDIA,%20sector%202,%20Wave%20City,%20Ghaziabad,%20Uttar%20Pradesh"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    color: "var(--gold-primary)",
                    fontWeight: 700,
                    fontSize: "0.84rem",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.3rem"
                  }}
                >
                  <MapPin size={14} />
                  Get Directions on Google Maps →
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div style={{
          borderTop: "1px solid #E2E8F0",
          paddingTop: "1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "1rem",
          fontSize: "0.78rem",
          color: "#64748B"
        }}>
          <div>
            © {new Date().getFullYear()} PropertyKraft. All Rights Reserved. Authorized independent real estate advisory.
          </div>

          <button
            onClick={scrollToTop}
            style={{
              backgroundColor: "#FFFFFF",
              border: "1px solid #E2E8F0",
              color: "#334155",
              padding: "0.35rem 0.75rem",
              borderRadius: "var(--radius-md)",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.35rem",
              fontWeight: 600,
              boxShadow: "0 1px 2px rgba(0,0,0,0.04)"
            }}
          >
            <span>Back to Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
