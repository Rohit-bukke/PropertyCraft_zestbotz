import React from "react";
import {
  Building2,
  TrendingUp,
  Home,
  Trees,
  Calendar,
  FileCheck2,
  Landmark,
  Paintbrush,
  Hammer,
  ArrowRight,
  Check
} from "lucide-react";

export default function ServicesSection({ onOpenSiteVisit, onSelectCategory }) {
  const coreServices = [
    {
      num: "01",
      title: "Property Buying",
      desc: "Find verified residential properties with transparent guidance and expert project comparison.",
      points: ["Verified Projects", "Best Price Support", "Site Visit Assistance"],
      icon: Home
    },
    {
      num: "02",
      title: "Investment Advisory",
      desc: "Get smart investment advice based on location growth, appreciation and future ROI.",
      points: ["ROI Analysis", "Price Trends", "Growth Potential"],
      icon: TrendingUp
    },
    {
      num: "03",
      title: "Luxury Apartments",
      desc: "Explore premium apartments with world-class amenities and modern lifestyle features.",
      points: ["2, 3 & 4 BHK Options", "Luxury Amenities", "Premium Locations"],
      icon: Building2,
      categoryTarget: "Apartments"
    },
    {
      num: "04",
      title: "Residential Plots",
      desc: "Choose well-located plots in Wave City (125–1000 Sq. Yds.) for building your dream home.",
      points: ["Prime Plot Sizes", "Clear Guidance", "Future Value"],
      icon: Trees,
      categoryTarget: "Plots"
    },
    {
      num: "05",
      title: "Site Visit Assistance",
      desc: "Schedule guided project visits with our experts and compare properties confidently.",
      points: ["Guided Visits", "Project Comparison", "Expert Support"],
      icon: Calendar
    },
    {
      num: "06",
      title: "After Sales Support",
      desc: "From booking to documentation and registry, our team supports you at every important stage.",
      points: ["Booking Support", "Documentation Help", "Client Assistance"],
      icon: FileCheck2
    }
  ];

  const specializedSolutions = [
    { label: "Buy Resale", icon: Home },
    { label: "Buy New", icon: Building2 },
    { label: "Sell Property", icon: TrendingUp },
    { label: "Invest Smart", icon: Trees },
    { label: "Guided Site Visit", icon: Calendar },
    { label: "Bank Loan Support", icon: Landmark },
    { label: "Interior Design", icon: Paintbrush },
    { label: "Construction Consultation", icon: Hammer }
  ];

  return (
    <section id="services-section" style={{
      padding: "4rem 0",
      backgroundColor: "#F8FAFC",
      borderBottom: "1px solid #E2E8F0"
    }}>
      <div className="container-custom">
        {/* Section Header */}
        <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 2.5rem" }}>
          <div style={{
            color: "var(--gold-primary)",
            fontSize: "0.82rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            marginBottom: "0.35rem"
          }}>
            Our Services • Complete Solutions Under One Roof
          </div>
          <h2 style={{
            fontFamily: "var(--font-sans)",
            fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)",
            fontWeight: 800,
            color: "#0F172A",
            marginBottom: "0.75rem",
            letterSpacing: "-0.02em"
          }}>
            Premium <span style={{ color: "var(--gold-primary)" }}>Real Estate Solutions</span>
          </h2>
          <p style={{ color: "#64748B", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>
            We provide expert property guidance, verified project options, home loan support, legal guidance, and complete support for buying or investing in Wave City.
          </p>
        </div>

        {/* 6 Core Services Grid */}
        <div className="row g-3 g-lg-4 mb-4">
          {coreServices.map((srv) => {
            const Icon = srv.icon;
            return (
              <div key={srv.num} className="col-12 col-md-6 col-lg-4">
                <div
                  style={{
                    backgroundColor: "#FFFFFF",
                    border: "1px solid #E2E8F0",
                    borderRadius: "var(--radius-xl)",
                    padding: "1.5rem",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "var(--shadow-sm)",
                    transition: "all 0.25s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-3px)";
                    e.currentTarget.style.boxShadow = "var(--shadow-md)";
                    e.currentTarget.style.borderColor = "#CBD5E1";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "var(--shadow-sm)";
                    e.currentTarget.style.borderColor = "#E2E8F0";
                  }}
                >
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <div style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "12px",
                        backgroundColor: "#FEF3C7",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#B45309"
                      }}>
                        <Icon size={20} />
                      </div>
                      <span style={{
                        fontSize: "1.25rem",
                        fontWeight: 800,
                        color: "#E2E8F0"
                      }}>
                        {srv.num}
                      </span>
                    </div>

                    <h3 style={{
                      fontFamily: "var(--font-sans)",
                      fontSize: "1.18rem",
                      fontWeight: 700,
                      color: "#0F172A",
                      marginBottom: "0.45rem"
                    }}>
                      {srv.title}
                    </h3>

                    <p style={{
                      fontSize: "0.86rem",
                      color: "#64748B",
                      lineHeight: 1.55,
                      marginBottom: "1rem"
                    }}>
                      {srv.desc}
                    </p>

                    <div className="d-flex flex-column gap-1 mb-3">
                      {srv.points.map((pt) => (
                        <div key={pt} style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem", color: "#334155", fontWeight: 600 }}>
                          <Check size={13} color="var(--gold-primary)" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (srv.categoryTarget && onSelectCategory) {
                        onSelectCategory(srv.categoryTarget);
                        const el = document.getElementById("properties-section");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      } else {
                        onOpenSiteVisit({ title: srv.title });
                      }
                    }}
                    style={{
                      background: "none",
                      border: "none",
                      borderTop: "1px solid #F1F5F9",
                      paddingTop: "0.75rem",
                      color: "var(--gold-primary)",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      cursor: "pointer",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.35rem",
                      paddingLeft: 0
                    }}
                  >
                    <span>View Details</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* 8 Quick End-to-End Service Pills */}
        <div style={{
          backgroundColor: "#FFFFFF",
          border: "1px solid #E2E8F0",
          borderRadius: "var(--radius-xl)",
          padding: "1.25rem 1.5rem",
          boxShadow: "var(--shadow-xs)"
        }}>
          <div className="row g-2 align-items-center">
            {specializedSolutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <div key={sol.label} className="col-6 col-sm-4 col-lg-3">
                  <button
                    onClick={() => onOpenSiteVisit({ title: sol.label })}
                    style={{
                      width: "100%",
                      backgroundColor: "#F8FAFC",
                      border: "1px solid #E2E8F0",
                      borderRadius: "var(--radius-md)",
                      padding: "0.65rem 0.75rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      color: "#0F172A",
                      fontSize: "0.82rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "all 0.2s"
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--gold-primary)";
                      e.currentTarget.style.backgroundColor = "#FFFDF7";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "#E2E8F0";
                      e.currentTarget.style.backgroundColor = "#F8FAFC";
                    }}
                  >
                    <Icon size={15} color="var(--gold-primary)" className="flex-shrink-0" />
                    <span style={{ textAlign: "left", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sol.label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
