import React from "react";
import {
  Award,
  CheckCircle2,
  ShieldCheck,
  Users,
  Scale,
  HeartHandshake,
  Building2,
  Phone,
  Calendar
} from "lucide-react";

export default function AboutSection({ onOpenSiteVisit }) {
  const teamMembers = [
    {
      name: "Yashu Gaur",
      initials: "YG",
      image: "/images/team/yashu-gaur.jpg",
      role: "Founder",
      bio: "Ex-Educationist and former English Trainer with extensive knowledge of Wave City's real estate market. A resident since 2018, dedicated to providing transparent property guidance."
    },
    {
      name: "Nitya Gupta",
      initials: "NG",
      image: "/images/team/nitya-gupta.jpg",
      role: "Customer Relationship Executive",
      bio: "Psychology (Honours) graduate bringing a people-first approach, helping clients understand their needs and ensuring a smooth property buying experience."
    },
    {
      name: "Jaitavya Gupta",
      initials: "JG",
      image: "/images/team/jaitavya-gupta.jpg",
      role: "Legal & Documentation Support",
      bio: "Law student assisting clients with legal awareness, documentation guidance, and ensuring transparency throughout every property transaction."
    }
  ];

  const dealInCategories = [
    "Luxury Apartments",
    "Luxury Villas",
    "Independent Floors",
    "Residential Plots",
    "Commercial Shops",
    "Office Spaces",
    "Investment Opportunities",
    "Budget Flats"
  ];

  return (
    <section id="about-section" style={{
      padding: "4rem 0",
      backgroundColor: "#FFFFFF",
      borderBottom: "1px solid #E2E8F0"
    }}>
      <div className="container-custom">
        {/* Top Story & Leadership Intro */}
        <div className="row g-4 align-items-center mb-5">
          <div className="col-12 col-lg-7">
            <div style={{
              color: "var(--gold-primary)",
              fontSize: "0.82rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: "0.4rem"
            }}>
              About PropertyKraft & Wave City Advisory
            </div>
            <h2 style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1.75rem, 3.2vw, 2.45rem)",
              fontWeight: 800,
              color: "#0F172A",
              marginBottom: "1rem",
              letterSpacing: "-0.02em",
              lineHeight: 1.2
            }}>
              Your Trusted Property Consultant in <span style={{ color: "var(--gold-primary)" }}>Wave City</span>
            </h2>
            <p style={{ color: "#475569", fontSize: "0.96rem", lineHeight: 1.7, marginBottom: "1.25rem" }}>
              Led by <strong style={{ color: "#0F172A" }}>Yashu Gaur</strong>, an ex-educationist and proud resident of Wave City since <strong style={{ color: "#0F172A" }}>2018</strong>, our customer-centric consultancy brings authentic local knowledge, market expertise, and honest guidance to help buyers and investors make well-informed property decisions.
            </p>

            {/* 01 & 02 Highlights */}
            <div className="row g-3 mb-4">
              <div className="col-12 col-sm-6">
                <div style={{
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "var(--radius-md)",
                  padding: "1rem",
                  height: "100%"
                }}>
                  <div style={{ color: "var(--gold-primary)", fontWeight: 800, fontSize: "0.8rem", marginBottom: "0.25rem" }}>
                    01 • EXPERIENCED TEAM
                  </div>
                  <div style={{ fontWeight: 700, color: "#0F172A", fontSize: "0.95rem", marginBottom: "0.2rem" }}>
                    Verified Projects
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "#64748B" }}>
                    Premium plots, villas, independent floors & luxury apartments.
                  </div>
                </div>
              </div>

              <div className="col-12 col-sm-6">
                <div style={{
                  backgroundColor: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                  borderRadius: "var(--radius-md)",
                  padding: "1rem",
                  height: "100%"
                }}>
                  <div style={{ color: "var(--gold-primary)", fontWeight: 800, fontSize: "0.8rem", marginBottom: "0.25rem" }}>
                    02 • EXPERT ADVISORY
                  </div>
                  <div style={{ fontWeight: 700, color: "#0F172A", fontSize: "0.95rem", marginBottom: "0.2rem" }}>
                    Goal-Aligned Selection
                  </div>
                  <div style={{ fontSize: "0.82rem", color: "#64748B" }}>
                    Right property selection tailored to your budget and ROI goals.
                  </div>
                </div>
              </div>
            </div>

            <div className="d-flex gap-2 flex-wrap">
              <button
                onClick={() => onOpenSiteVisit(null)}
                className="btn-gold"
                style={{ padding: "0.7rem 1.35rem", fontSize: "0.9rem" }}
              >
                <Calendar size={15} />
                <span>Speak With Expert</span>
              </button>
              <a
                href="tel:+917678118972"
                className="btn-secondary"
                style={{ padding: "0.7rem 1.35rem", fontSize: "0.9rem", textDecoration: "none" }}
              >
                <Phone size={15} color="var(--gold-primary)" />
                <span>+91 76781 18972</span>
              </a>
            </div>
          </div>

          {/* Right Visual Card + Metrics */}
          <div className="col-12 col-lg-5">
            <div style={{
              position: "relative",
              borderRadius: "var(--radius-xl)",
              overflow: "hidden",
              border: "1px solid #E2E8F0",
              boxShadow: "var(--shadow-lg)",
              backgroundColor: "#F8FAFC"
            }}>
              <img
                src="/images/luxury-villa.webp"
                alt="Wave City Property Consultants"
                style={{ width: "100%", height: "280px", objectFit: "cover", display: "block" }}
              />
              <div className="p-3 p-md-4 bg-white">
                <div className="row g-2 text-center">
                  <div className="col-6 border-end">
                    <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "var(--gold-primary)" }}>20+ Years</div>
                    <div style={{ fontSize: "0.76rem", color: "#64748B", fontWeight: 600 }}>Combined Experience</div>
                  </div>
                  <div className="col-6">
                    <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#0F172A" }}>7+</div>
                    <div style={{ fontSize: "0.76rem", color: "#64748B", fontWeight: 600 }}>Property Categories</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Meet Our Team */}
        <div style={{ marginBottom: "3rem" }}>
          <div style={{ textAlign: "center", maxWidth: "700px", margin: "0 auto 2rem" }}>
            <div style={{
              color: "var(--gold-primary)",
              fontSize: "0.8rem",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              marginBottom: "0.3rem"
            }}>
              Meet Our Team
            </div>
            <h3 style={{
              fontFamily: "var(--font-sans)",
              fontSize: "clamp(1.5rem, 2.8vw, 2rem)",
              fontWeight: 800,
              color: "#0F172A",
              marginBottom: "0.5rem"
            }}>
              Passionate Professionals Behind <span style={{ color: "var(--gold-primary)" }}>Our Advisory</span>
            </h3>
            <p style={{ color: "#64748B", fontSize: "0.9rem", margin: 0 }}>
              Local market knowledge, customer-first service, legal awareness, and honest guidance.
            </p>
          </div>

          <div className="row g-3 g-lg-4">
            {teamMembers.map((member) => (
              <div key={member.name} className="col-12 col-md-4">
                <div style={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E2E8F0",
                  borderRadius: "var(--radius-xl)",
                  overflow: "hidden",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "var(--shadow-sm)",
                  transition: "transform 0.25s ease, box-shadow 0.25s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "var(--shadow-md)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                }}
                >
                  <div style={{
                    width: "100%",
                    height: "280px",
                    backgroundColor: "#F8FAFC",
                    overflow: "hidden",
                    borderBottom: "1px solid #E2E8F0"
                  }}>
                    <img
                      src={member.image}
                      alt={member.name}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "top center",
                        display: "block"
                      }}
                    />
                  </div>
                  <div style={{ padding: "1.35rem", flex: 1, display: "flex", flexDirection: "column" }}>
                    <div style={{ fontWeight: 800, color: "#0F172A", fontSize: "1.12rem", marginBottom: "0.2rem" }}>
                      {member.name}
                    </div>
                    <div style={{ fontSize: "0.8rem", color: "var(--gold-primary)", fontWeight: 700, marginBottom: "0.65rem" }}>
                      {member.role}
                    </div>
                    <p style={{ fontSize: "0.86rem", color: "#475569", lineHeight: 1.6, margin: 0 }}>
                      {member.bio}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* What We Deal In Strip */}
        <div style={{
          backgroundColor: "#F8FAFC",
          border: "1px solid #E2E8F0",
          borderRadius: "var(--radius-xl)",
          padding: "1.5rem"
        }}>
          <div className="row g-3 align-items-center">
            <div className="col-12 col-lg-4">
              <div style={{ color: "var(--gold-primary)", fontSize: "0.76rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                What We Deal In
              </div>
              <h4 style={{ fontFamily: "var(--font-sans)", fontWeight: 700, fontSize: "1.18rem", color: "#0F172A", marginTop: "0.2rem" }}>
                Helping You Find the Perfect Property in Wave City
              </h4>
            </div>
            <div className="col-12 col-lg-8">
              <div className="d-flex flex-wrap gap-2">
                {dealInCategories.map((cat) => (
                  <span
                    key={cat}
                    style={{
                      backgroundColor: "#FFFFFF",
                      border: "1px solid #CBD5E1",
                      color: "#1E293B",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      padding: "0.45rem 0.9rem",
                      borderRadius: "100px",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      boxShadow: "var(--shadow-xs)"
                    }}
                  >
                    <CheckCircle2 size={14} color="var(--gold-primary)" />
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
