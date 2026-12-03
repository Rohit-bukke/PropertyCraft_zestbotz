import React, { useState } from "react";
import { 
  Search, 
  Phone,
  MessageCircle,
  Award
} from "lucide-react";

export default function Hero({ 
  onSearch, 
  onSelectCategory, 
  onOpenSiteVisit 
}) {
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("All");
  const [budget, setBudget] = useState("any");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({
      search: keyword,
      category: category,
      budget: budget
    });
    const el = document.getElementById("properties-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section style={{
      position: "relative",
      minHeight: "75vh",
      display: "flex",
      alignItems: "center",
      background: "linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 100%)",
      borderBottom: "1px solid #E2E8F0",
      overflow: "hidden",
      padding: "2.5rem 0 3.5rem"
    }}>
      {/* Subtle light geometric grid overlay */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: "linear-gradient(#E2E8F0 1px, transparent 1px), linear-gradient(90deg, #E2E8F0 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        opacity: 0.35,
        pointerEvents: "none"
      }} />

      {/* Soft warm ambient light glow */}
      <div style={{
        position: "absolute",
        top: "0%",
        left: "50%",
        transform: "translateX(-50%)",
        width: "600px",
        maxWidth: "90vw",
        height: "300px",
        background: "radial-gradient(circle, rgba(197, 154, 39, 0.08) 0%, transparent 70%)",
        filter: "blur(50px)",
        pointerEvents: "none"
      }} />

      <div className="container-custom" style={{ position: "relative", zIndex: 10, width: "100%" }}>
        <div style={{ maxWidth: "940px", margin: "0 auto", textAlign: "center" }}>
          
          {/* Official Partner Badge */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.38rem 1.05rem",
            borderRadius: "100px",
            background: "#FEF3C7",
            border: "1px solid #FDE68A",
            marginBottom: "1.15rem",
            boxShadow: "0 1px 3px rgba(180, 83, 9, 0.08)",
            maxWidth: "100%"
          }}>
            <Award size={15} color="#B45309" className="flex-shrink-0" />
            <span style={{ 
              color: "#92400E", 
              fontSize: "clamp(0.72rem, 2.5vw, 0.8rem)", 
              fontWeight: 700, 
              letterSpacing: "0.06em",
              textTransform: "uppercase"
            }}>
              DELHI NCR’S MOST TRUSTED
            </span>
          </div>

          {/* Large Clean Modern Headline */}
          <h1 style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(2.1rem, 5vw, 3.65rem)",
            fontWeight: 800,
            color: "#0F172A",
            lineHeight: 1.12,
            marginBottom: "1rem",
            letterSpacing: "-0.03em"
          }}>
            <span style={{ color: "var(--gold-primary)" }}>Wave City</span> Property Consultants
          </h1>

          {/* Subheading */}
          <p style={{
            fontSize: "clamp(0.95rem, 2.2vw, 1.15rem)",
            color: "#475569",
            maxWidth: "700px",
            margin: "0 auto 1.5rem",
            lineHeight: 1.6,
            fontWeight: 500
          }}>
            Expert guidance. Best deals. Hassle-free experience. We help you find & invest in the right property in Wave City.
          </p>

          {/* Direct Call & WhatsApp Action Buttons */}
          <div className="d-flex justify-content-center align-items-center gap-2 gap-sm-3 flex-wrap mb-4">
            <a
              href="tel:+917678118972"
              className="btn-gold"
              style={{ padding: "0.75rem 1.5rem", fontSize: "0.95rem", textDecoration: "none" }}
            >
              <Phone size={16} />
              <span>Call Now: 7678118972</span>
            </a>

            <a
              href="https://wa.me/917678118972?text=Hello,%20I%20am%20interested%20in%20Wave%20City%20properties."
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
              style={{
                padding: "0.75rem 1.4rem",
                fontSize: "0.95rem",
                textDecoration: "none",
                borderColor: "#86EFAC",
                backgroundColor: "#F0FDF4",
                color: "#15803D"
              }}
            >
              <MessageCircle size={16} color="#16A34A" />
              <span>WhatsApp Us</span>
            </a>
          </div>

          {/* Luxury Instant Search Card - Bootstrap Grid Powered */}
          <div style={{
            backgroundColor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            padding: "1.25rem",
            borderRadius: "var(--radius-xl)",
            marginBottom: "2.5rem",
            textAlign: "left",
            boxShadow: "0 10px 30px -4px rgba(15, 23, 42, 0.08), 0 2px 8px -2px rgba(15, 23, 42, 0.04)"
          }}>
            <form onSubmit={handleSubmit}>
              <div className="row g-2 align-items-end">
                {/* Keyword Search */}
                <div className="col-12 col-md-4">
                  <label style={{ 
                    display: "block", 
                    fontSize: "0.72rem", 
                    fontWeight: 700, 
                    textTransform: "uppercase", 
                    color: "#0F172A", 
                    marginBottom: "0.3rem",
                    letterSpacing: "0.05em"
                  }}>
                    Search Project or Sector
                  </label>
                  <div style={{ position: "relative" }}>
                    <Search size={16} color="#94A3B8" style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }} />
                    <input
                      type="text"
                      value={keyword}
                      onChange={(e) => setKeyword(e.target.value)}
                      placeholder="e.g. Veridia, Eligo, Plots, 3 BHK..."
                      style={{
                        width: "100%",
                        backgroundColor: "#F8FAFC",
                        border: "1px solid #CBD5E1",
                        borderRadius: "var(--radius-md)",
                        padding: "0.65rem 0.85rem 0.65rem 2.3rem",
                        color: "#0F172A",
                        fontSize: "0.9rem",
                        outline: "none",
                        transition: "border-color 0.2s, background-color 0.2s"
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = "var(--gold-primary)";
                        e.target.style.backgroundColor = "#FFFFFF";
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = "#CBD5E1";
                        e.target.style.backgroundColor = "#F8FAFC";
                      }}
                    />
                  </div>
                </div>

                {/* Category Segment Selector */}
                <div className="col-12 col-sm-6 col-md-3">
                  <label style={{ 
                    display: "block", 
                    fontSize: "0.72rem", 
                    fontWeight: 700, 
                    textTransform: "uppercase", 
                    color: "#0F172A", 
                    marginBottom: "0.3rem",
                    letterSpacing: "0.05em"
                  }}>
                    Property Segment
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{
                      width: "100%",
                      backgroundColor: "#F8FAFC",
                      border: "1px solid #CBD5E1",
                      borderRadius: "var(--radius-md)",
                      padding: "0.65rem 0.85rem",
                      color: "#0F172A",
                      fontSize: "0.9rem",
                      outline: "none",
                      cursor: "pointer"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "var(--gold-primary)"}
                    onBlur={(e) => e.target.style.borderColor = "#CBD5E1"}
                  >
                    <option value="All">All Property Types</option>
                    <option value="Apartments">Apartments (Eligo, SKA, Dream Homes)</option>
                    <option value="Plots">Freehold Plots (Oakwood, Palmwood)</option>
                    <option value="Villas">Luxury Villas & Floors (Veridia)</option>
                    <option value="Commercial">Commercial & Retail (Wave Galleria)</option>
                  </select>
                </div>

                {/* Budget Filter */}
                <div className="col-12 col-sm-6 col-md-3">
                  <label style={{ 
                    display: "block", 
                    fontSize: "0.72rem", 
                    fontWeight: 700, 
                    textTransform: "uppercase", 
                    color: "#0F172A", 
                    marginBottom: "0.3rem",
                    letterSpacing: "0.05em"
                  }}>
                    Investment Budget
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    style={{
                      width: "100%",
                      backgroundColor: "#F8FAFC",
                      border: "1px solid #CBD5E1",
                      borderRadius: "var(--radius-md)",
                      padding: "0.65rem 0.85rem",
                      color: "#0F172A",
                      fontSize: "0.9rem",
                      outline: "none",
                      cursor: "pointer"
                    }}
                    onFocus={(e) => e.target.style.borderColor = "var(--gold-primary)"}
                    onBlur={(e) => e.target.style.borderColor = "#CBD5E1"}
                  >
                    <option value="any">Any Budget</option>
                    <option value="under_50l">Under ₹50 Lakh</option>
                    <option value="50l_1cr">₹50 Lakh - ₹1 Crore</option>
                    <option value="1cr_2cr">₹1 Crore - ₹2 Crore</option>
                    <option value="above_2cr">Above ₹2 Crore (Luxury)</option>
                  </select>
                </div>

                {/* Search Button */}
                <div className="col-12 col-md-2">
                  <button
                    type="submit"
                    className="btn-gold w-100"
                    style={{ padding: "0.68rem 1rem", fontSize: "0.92rem", justifyContent: "center" }}
                  >
                    <Search size={16} />
                    <span>Search</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Visual Architectural Portfolio Strip - Full-Fledged Showcase */}
          <div className="row g-2 g-md-3 mb-4">
            {[
              {
                title: "Luxury Villas & Floors",
                subtitle: "Wave Veridia • From ₹65L",
                category: "Villas",
                image: "/images/luxury-villa.webp"
              },
              {
                title: "Smart High-Rise Apartments",
                subtitle: "Eligo & Dream Homes • From ₹32L",
                category: "Apartments",
                image: "/images/luxury-apartments.jpg"
              },
              {
                title: "Freehold Residential Plots",
                subtitle: "135–500 Sq. Yd. • From ₹75L",
                category: "Plots",
                image: "/images/residential-plots.jpg"
              },
              {
                title: "Commercial & High-Street",
                subtitle: "Wave Galleria • From ₹38L",
                category: "Commercial",
                image: "/images/commercial-retail.jpg"
              }
            ].map((item) => (
              <div key={item.category} className="col-6 col-lg-3">
                <div
                  onClick={() => {
                    onSelectCategory(item.category);
                    const el = document.getElementById("properties-section");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  style={{
                    position: "relative",
                    height: "145px",
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                    cursor: "pointer",
                    border: "1px solid #E2E8F0",
                    boxShadow: "var(--shadow-sm)",
                    transition: "transform 0.25s ease, box-shadow 0.25s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block"
                    }}
                  />
                  <div style={{
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(15, 23, 42, 0.84) 0%, rgba(15, 23, 42, 0.15) 60%, transparent 100%)"
                  }} />
                  <div style={{
                    position: "absolute",
                    bottom: "0.65rem",
                    left: "0.75rem",
                    right: "0.75rem",
                    textAlign: "left"
                  }}>
                    <div style={{
                      color: "#FFFFFF",
                      fontSize: "clamp(0.78rem, 2vw, 0.9rem)",
                      fontWeight: 700,
                      lineHeight: 1.2
                    }}>
                      {item.title}
                    </div>
                    <div style={{
                      color: "#FDE68A",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      marginTop: "2px"
                    }}>
                      {item.subtitle}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 4 Pillars Trust Metrics - Responsive Bootstrap Grid */}
          <div className="row g-2 g-md-3 justify-content-center">
            <div className="col-6 col-md-3">
              <div style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                padding: "0.85rem 0.75rem",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-xs)",
                textAlign: "center",
                height: "100%"
              }}>
                <div style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(1.2rem, 2.5vw, 1.55rem)",
                  fontWeight: 800,
                  color: "#0F172A"
                }}>
                  20+ <span style={{ color: "var(--gold-primary)", fontSize: "0.85rem" }}>Years</span>
                </div>
                <div style={{ fontSize: "0.74rem", color: "#64748B", fontWeight: 600, marginTop: "2px" }}>
                  Combined Experience
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                padding: "0.85rem 0.75rem",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-xs)",
                textAlign: "center",
                height: "100%"
              }}>
                <div style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(1.2rem, 2.5vw, 1.55rem)",
                  fontWeight: 800,
                  color: "#0F172A"
                }}>
                  1000+ <span style={{ color: "#16A34A", fontSize: "0.85rem" }}>Clients</span>
                </div>
                <div style={{ fontSize: "0.74rem", color: "#64748B", fontWeight: 600, marginTop: "2px" }}>
                  Happy Homeowners
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                padding: "0.85rem 0.75rem",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-xs)",
                textAlign: "center",
                height: "100%"
              }}>
                <div style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(1.2rem, 2.5vw, 1.55rem)",
                  fontWeight: 800,
                  color: "#0F172A"
                }}>
                  ₹500Cr+ <span style={{ color: "var(--gold-primary)", fontSize: "0.85rem" }}>Advised</span>
                </div>
                <div style={{ fontSize: "0.74rem", color: "#64748B", fontWeight: 600, marginTop: "2px" }}>
                  Worth Property Sold
                </div>
              </div>
            </div>

            <div className="col-6 col-md-3">
              <div style={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                padding: "0.85rem 0.75rem",
                borderRadius: "var(--radius-md)",
                boxShadow: "var(--shadow-xs)",
                textAlign: "center",
                height: "100%"
              }}>
                <div style={{
                  fontFamily: "var(--font-sans)",
                  fontSize: "clamp(1.2rem, 2.5vw, 1.55rem)",
                  fontWeight: 800,
                  color: "#0F172A"
                }}>
                  125–1000 <span style={{ color: "#2563EB", fontSize: "0.85rem" }}>Sq.Yd</span>
                </div>
                <div style={{ fontSize: "0.74rem", color: "#64748B", fontWeight: 600, marginTop: "2px" }}>
                  Residential Plots
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
