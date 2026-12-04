import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CategoryShowcase from "./components/CategoryShowcase";
import PropertyDiscovery from "./components/PropertyDiscovery";
import PropertyDetailModal from "./components/PropertyDetailModal";
import ComparisonDrawer from "./components/ComparisonDrawer";
import ComparisonDock from "./components/ComparisonDock";
import CalculatorModal from "./components/CalculatorModal";
import SiteVisitModal from "./components/SiteVisitModal";
import BrochureModal from "./components/BrochureModal";
import TownshipHighlights from "./components/TownshipHighlights";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import CompetitorAdvantage from "./components/CompetitorAdvantage";
import Testimonials from "./components/Testimonials";
import FAQSection from "./components/FAQSection";
import Footer from "./components/Footer";

import { 
  fetchProperties, 
  fetchCategories, 
  fetchTestimonials, 
  fetchFAQs, 
  fetchBrandMeta 
} from "./services/api";

// Fallback initial dataset in case backend is loading
const FALLBACK_PROPERTIES = [
  {
    id: "prop-jade-county-wave-city",
    slug: "jade-county-wave-city",
    title: "Jade County",
    subtitle: "Nature-Inspired 3BHK - 4BHK Luxury Homes in Wave City",
    category: "Apartments",
    developer: "County Group",
    location: "Wave City, NH-24, Ghaziabad",
    sector: "Sector 2 / Central Greens",
    price_starting_inr: 27117000,
    price_max_inr: 42000000,
    price_starting_formatted: "₹2.71 Cr*",
    price_per_sqft: 10800,
    configuration: "3 & 4 BHK Luxury Residences",
    bhk_options: ["3 BHK", "4 BHK"],
    rera_id: "UPRERAPRJ_JADE_WAVE",
    possession_date: "Dec 2028",
    construction_status: "New Launch",
    area_range_sqft: "2,350 - 3,650 Sq. Ft.",
    tags: ["Nature Inspired", "End-user Families", "Clubhouse & Parks", "Smart Features"],
    is_featured: true,
    is_hot_deal: true,
    badge: "Featured Luxury",
    hero_image: "/images/jade-county.jpg",
    gallery: [
      "/images/jade-county.jpg",
      "/images/luxury-apartments.jpg",
      "/images/gaur-nyc.jpg"
    ],
    description: "Jade County delivers nature-inspired 3 & 4 BHK luxury homes in Wave City designed for end-user families seeking balanced luxury, expansive green parks, and modern smart home features.",
    key_highlights: [
      "Nature-inspired architecture with landscaped central greens",
      "Starting from ₹2,71,17,000/- with flexible payment plans",
      "Exclusive clubhouse, parks, and multi-tier smart security"
    ],
    amenities: [
      { name: "Grand Clubhouse & Parks", category: "Leisure" },
      { name: "Smart Home Features", category: "Tech" },
      { name: "24/7 Multi-Tier Security", category: "Safety" }
    ],
    floor_plans: [],
    connectivity: [
      { destination: "Delhi-Meerut Expressway", distance_km: 1.0, time_mins: 2, type: "Highway" },
      { destination: "Noida Sector 62 Metro", distance_km: 14.0, time_mins: 15, type: "Metro" }
    ],
    brochure_url: "/downloads/jade-county.pdf",
    rental_yield_pct: 5.2,
    projected_roi_3yr_pct: 40.0
  },
  {
    id: "prop-gaur-nyc-residences",
    slug: "gaur-nyc-residences-wave-city",
    title: "Gaur NYC Residences",
    subtitle: "Manhattan-Inspired 2, 3 & 4 BHK Luxury Apartments",
    category: "Apartments",
    developer: "Gaurs Group",
    location: "Wave City, NH-24, Ghaziabad",
    sector: "Sector 2 / NH-24 Frontage",
    price_starting_inr: 26517790,
    price_max_inr: 41000000,
    price_starting_formatted: "₹2.65 Cr*",
    price_per_sqft: 10500,
    configuration: "2, 3 & 4 BHK Luxury Apartments",
    bhk_options: ["2 BHK", "3 BHK", "4 BHK"],
    rera_id: "UPRERAPRJ_GAUR_NYC",
    possession_date: "Dec 2028",
    construction_status: "New Launch",
    area_range_sqft: "2,210 - 3,800 Sq. Ft.",
    tags: ["Manhattan Inspired", "Pool & Spa", "Urban Sophistication", "Smart Features"],
    is_featured: true,
    is_hot_deal: true,
    badge: "Manhattan Luxury",
    hero_image: "/images/gaur-nyc.jpg",
    gallery: [
      "/images/gaur-nyc.jpg",
      "/images/jade-county.jpg",
      "/images/luxury-apartments.jpg"
    ],
    description: "Gaur NYC Residences brings Manhattan-inspired urban sophistication to Wave City NH-24, featuring iconic Art Deco towers, resort-grade pool, spa, and sports facilities.",
    key_highlights: [
      "Manhattan-inspired Art Deco elevation & grand podium",
      "Starting from ₹2,65,17,790/- for spacious 2, 3 & 4 BHK units",
      "Pool, Spa, Sports complex & smart home automation"
    ],
    amenities: [
      { name: "Swimming Pool & Spa", category: "Leisure" },
      { name: "Sports & Fitness Arena", category: "Sports" },
      { name: "Smart Home Features", category: "Tech" }
    ],
    floor_plans: [],
    connectivity: [
      { destination: "Delhi-Meerut Expressway", distance_km: 0.8, time_mins: 2, type: "Highway" },
      { destination: "Akshardham Temple, Delhi", distance_km: 24.0, time_mins: 22, type: "Highway" }
    ],
    brochure_url: "/downloads/gaur-nyc.pdf",
    rental_yield_pct: 5.5,
    projected_roi_3yr_pct: 44.0
  },
  {
    id: "prop-gulshan-empire",
    slug: "gulshan-empire-wave-city",
    title: "Gulshan Empire",
    subtitle: "Contemporary Ultra-Luxury 3 & 4 BHK Homes",
    category: "Apartments",
    developer: "Gulshan Homz",
    location: "Wave City, NH-24, Ghaziabad",
    sector: "Sector 2 / Wave City",
    price_starting_inr: 21787510,
    price_max_inr: 34000000,
    price_starting_formatted: "₹2.18 Cr*",
    price_per_sqft: 9800,
    configuration: "3 & 4 BHK Ultra Luxury Homes",
    bhk_options: ["3 BHK", "4 BHK"],
    rera_id: "UPRERAPRJ_GULSHAN",
    possession_date: "Mid 2028",
    construction_status: "Under Construction",
    area_range_sqft: "2,100 - 3,200 Sq. Ft.",
    tags: ["Contemporary Luxury", "HNI Buyers", "Prestige Living", "Premium Clubhouse"],
    is_featured: true,
    is_hot_deal: false,
    badge: "Prestige Living",
    hero_image: "/images/luxury-apartments.jpg",
    gallery: [
      "/images/luxury-apartments.jpg",
      "/images/jade-county.jpg"
    ],
    description: "Gulshan Empire offers contemporary ultra-luxury 3 & 4 BHK homes tailored for HNI buyers and luxury seekers, complete with a premium clubhouse and smart living amenities.",
    key_highlights: [
      "Contemporary luxury architecture designed for HNI families",
      "Starting from ₹2,17,87,510/-",
      "Premium clubhouse, concierge & smart home features"
    ],
    amenities: [
      { name: "Premium Clubhouse", category: "Leisure" },
      { name: "Smart Home Features", category: "Tech" }
    ],
    floor_plans: [],
    connectivity: [
      { destination: "Delhi-Meerut Expressway", distance_km: 1.2, time_mins: 3, type: "Highway" }
    ],
    brochure_url: "/downloads/gulshan-empire.pdf",
    rental_yield_pct: 5.3,
    projected_roi_3yr_pct: 41.0
  },
  {
    id: "prop-karyan-trevana",
    slug: "karyan-trevana-wave-city",
    title: "Karyan Trevana",
    subtitle: "Resort-Style 3 & 4 BHK Luxury Homes in Wave City",
    category: "Apartments",
    developer: "Karyan Infratech",
    location: "Wave City, NH-24, Ghaziabad",
    sector: "Sector 3 / Wave City",
    price_starting_inr: 19744025,
    price_max_inr: 29500000,
    price_starting_formatted: "₹1.97 Cr*",
    price_per_sqft: 8900,
    configuration: "3 & 4 BHK Luxury Homes",
    bhk_options: ["3 BHK", "4 BHK"],
    rera_id: "UPRERAPRJ_TREVANA",
    possession_date: "2028",
    construction_status: "Under Construction",
    area_range_sqft: "1,950 - 2,900 Sq. Ft.",
    tags: ["Resort Style Living", "Relaxed Luxury", "Resort Amenities", "Smart Features"],
    is_featured: true,
    is_hot_deal: false,
    badge: "Resort Living",
    hero_image: "/images/luxury-villa.webp",
    gallery: [
      "/images/luxury-villa.webp",
      "/images/jade-county.jpg"
    ],
    description: "Karyan Trevana brings relaxed, resort-style 3 & 4 BHK luxury living to Wave City with lush water courts, wellness decks, and resort-grade amenities.",
    key_highlights: [
      "Resort-style architecture for relaxed luxury living",
      "Starting from ₹1,97,44,025/-",
      "Smart home controls & wellness resort amenities"
    ],
    amenities: [
      { name: "Resort Amenities & Pool", category: "Leisure" },
      { name: "Smart Features", category: "Tech" }
    ],
    floor_plans: [],
    connectivity: [
      { destination: "Delhi-Meerut Expressway", distance_km: 1.3, time_mins: 3, type: "Highway" }
    ],
    brochure_url: "/downloads/karyan-trevana.pdf",
    rental_yield_pct: 5.0,
    projected_roi_3yr_pct: 38.0
  },
  {
    id: "prop-ska-divine",
    slug: "ska-divine-wave-city",
    title: "SKA Divine",
    subtitle: "3 & 4 BHK Premium Homes with Mivan Construction",
    category: "Apartments",
    developer: "SKA Group",
    location: "Wave City, NH-24, Ghaziabad",
    sector: "Sector 3 / Wave City",
    price_starting_inr: 18086250,
    price_max_inr: 26500000,
    price_starting_formatted: "₹1.81 Cr*",
    price_per_sqft: 8600,
    configuration: "3 & 4 BHK Premium Homes",
    bhk_options: ["3 BHK", "4 BHK"],
    rera_id: "UPRERAPRJ_SKA_DIVINE",
    possession_date: "2028",
    construction_status: "Under Construction",
    area_range_sqft: "1,850 - 2,750 Sq. Ft.",
    tags: ["Premium Homes", "Mivan Construction", "Clubhouse", "Smart Living"],
    is_featured: true,
    is_hot_deal: true,
    badge: "Premium Launch",
    hero_image: "/images/jade-county.jpg",
    gallery: [
      "/images/jade-county.jpg",
      "/images/luxury-apartments.jpg"
    ],
    description: "SKA Divine offers modern 3 & 4 BHK premium homes in Wave City featuring earthquake-resistant Mivan construction, dual clubhouses, and direct NH-24 expressway connectivity.",
    key_highlights: [
      "Starting from ₹1,80,86,250/-",
      "Advanced Mivan construction & modern clubhouse",
      "Adjacent to high-street retail & schools"
    ],
    amenities: [
      { name: "Temperature Controlled Pool", category: "Sports" },
      { name: "Clubhouse & Gym", category: "Fitness" }
    ],
    floor_plans: [],
    connectivity: [
      { destination: "Delhi-Meerut Expressway", distance_km: 1.2, time_mins: 3, type: "Highway" }
    ],
    brochure_url: "/downloads/ska-divine.pdf",
    rental_yield_pct: 5.1,
    projected_roi_3yr_pct: 39.0
  },
  {
    id: "prop-ska-imperia",
    slug: "ska-imperia-wave-city",
    title: "SKA Imperia",
    subtitle: "3 BHK Luxury Homes in Wave City",
    category: "Apartments",
    developer: "SKA Group",
    location: "Wave City, NH-24, Ghaziabad",
    sector: "Sector 4 / Wave City",
    price_starting_inr: 15040000,
    price_max_inr: 19500000,
    price_starting_formatted: "₹1.50 Cr*",
    price_per_sqft: 8200,
    configuration: "3 BHK Luxury Homes",
    bhk_options: ["3 BHK"],
    rera_id: "UPRERAPRJ_SKA_IMPERIA",
    possession_date: "2027",
    construction_status: "Under Construction",
    area_range_sqft: "1,650 - 1,950 Sq. Ft.",
    tags: ["3 BHK Luxury", "Smart Homes", "Clubhouse", "Park Facing"],
    is_featured: true,
    is_hot_deal: false,
    badge: "3 BHK Luxury",
    hero_image: "/images/gaur-nyc.jpg",
    gallery: [
      "/images/gaur-nyc.jpg",
      "/images/luxury-apartments.jpg"
    ],
    description: "SKA Imperia delivers spacious 3 BHK luxury homes in Wave City starting from ₹1,50,40,000/-, crafted for modern families looking for prime connectivity and green views.",
    key_highlights: [
      "Starting from ₹1,50,40,000/- for 3 BHK luxury residences",
      "Park-facing balconies & modern clubhouse amenities",
      "15 mins to Noida Sector 62 via 14-lane NH-24"
    ],
    amenities: [
      { name: "Modern Clubhouse", category: "Leisure" },
      { name: "24/7 Gated Security", category: "Safety" }
    ],
    floor_plans: [],
    connectivity: [
      { destination: "Noida Sector 62", distance_km: 14.5, time_mins: 15, type: "Metro" }
    ],
    brochure_url: "/downloads/ska-imperia.pdf",
    rental_yield_pct: 5.0,
    projected_roi_3yr_pct: 37.0
  },
  {
    id: "prop-veridia-wave-city",
    slug: "wave-veridia-oakwood-enclave",
    title: "Wave Veridia",
    subtitle: "Ultra-Luxury Low-Rise Floors & Magnificent 5 BHK Skyvillas",
    category: "Villas",
    developer: "Wave Infratech (Palafox International)",
    location: "Oakwood Enclave, Wave City, NH-24, Ghaziabad",
    sector: "Sector 2 / Oakwood Enclave",
    price_starting_inr: 18500000,
    price_max_inr: 36500000,
    price_starting_formatted: "₹1.85 Cr*",
    price_per_sqft: 7750,
    configuration: "4 BHK Low-Rise & 5 BHK Skyvillas",
    bhk_options: ["4 BHK", "5 BHK"],
    rera_id: "UPRERAPRJ13945",
    possession_date: "Ready / Dec 2025",
    construction_status: "Ready to Move",
    area_range_sqft: "2,385 - 4,089 Sq. Ft.",
    tags: ["Ultra Luxury", "Low Rise Living", "Private Terrace", "Home Automation"],
    is_featured: true,
    is_hot_deal: false,
    badge: "Signature Luxury",
    hero_image: "/images/luxury-villa.webp",
    gallery: [
      "/images/luxury-villa.webp",
      "/images/luxury-apartments.jpg",
      "/images/residential-plots.jpg"
    ],
    description: "Wave Veridia sets a benchmark in elite suburban living within Wave City. Designed by master architects Palafox Associates (Spain), Veridia features exclusive 4 BHK Low-Rise Residences and colossal 5 BHK duplex Skyvillas with double-height ceiling living rooms and private panoramic terraces. Privileged access to the 30,000 sq.ft. Oakwood Clubhouse.",
    key_highlights: [
      "Palafox Associates (Spain) Architecture",
      "Only 2 homes per floor with dedicated dual elevators",
      "Expansive 30,000 sq.ft. Oakwood Clubhouse with Olympic-sized pool",
      "Italian marble flooring & complete VRV air-conditioning"
    ],
    amenities: [
      { name: "30,000 Sq.Ft Clubhouse", category: "Leisure" },
      { name: "Olympic-Size Pool", category: "Sports" },
      { name: "Smart Home Automation", category: "Tech" },
      { name: "24/7 Multi-Tier Biometric Security", category: "Safety" }
    ],
    floor_plans: [
      {
        name: "4 BHK + Family Lounge + Servant",
        bhk: "4 BHK",
        area_sqft: 2385,
        carpet_area_sqft: 1780,
        price_inr: 18500000,
        price_formatted: "₹1.85 Cr",
        image_url: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=80"
      },
      {
        name: "5 BHK Grand Skyvilla",
        bhk: "5 BHK",
        area_sqft: 4089,
        carpet_area_sqft: 3120,
        price_inr: 36500000,
        price_formatted: "₹3.65 Cr",
        image_url: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=80"
      }
    ],
    connectivity: [
      { destination: "Akshardham Temple, Delhi", distance_km: 24.5, time_mins: 25, type: "Highway" },
      { destination: "Noida Sector 62 Metro Hub", distance_km: 14.0, time_mins: 15, type: "Metro" },
      { destination: "Delhi-Meerut Expressway", distance_km: 1.2, time_mins: 3, type: "Highway" }
    ],
    brochure_url: "/downloads/veridia.pdf",
    rental_yield_pct: 5.4,
    projected_roi_3yr_pct: 42.0
  },
  {
    "id": "prop-eligo-wave-city",
    "slug": "wave-eligo-smart-homes",
    "title": "Wave Eligo",
    "subtitle": "Mid-Rise Premium 3 BHK Smart Residences Overlooking Central Greens",
    "category": "Apartments",
    "developer": "Wave Infratech",
    "location": "Greenwood Enclave, Wave City, NH-24, Ghaziabad",
    "sector": "Sector 4 / Greenwood Enclave",
    "price_starting_inr": 9800000,
    "price_max_inr": 14500000,
    "price_starting_formatted": "₹98.0 Lakh*",
    "price_per_sqft": 6490,
    "configuration": "3 BHK + 3T Smart Residences",
    "bhk_options": ["3 BHK"],
    "rera_id": "UPRERAPRJ14832",
    "possession_date": "Ready for Fit-out",
    "construction_status": "Ready to Move",
    "area_range_sqft": "1,510 Sq. Ft.",
    "tags": ["Smart Homes", "80% Green Open Area", "Balcony Greens", "Modern Clubhouse"],
    "is_featured": true,
    "is_hot_deal": true,
    "badge": "Best Seller 2026",
    "hero_image": "/images/luxury-apartments.jpg",
    "gallery": [
      "/images/luxury-apartments.jpg",
      "/images/luxury-villa.webp"
    ],
    "description": "Wave Eligo is a premier mid-rise enclave crafted for upwardly mobile urban families who demand both nature and digital convenience. Located within Greenwood Enclave right alongside Wave City's central boulevard.",
    "key_highlights": [
      "3-side open residences with uninterrupted skyline and landscape views",
      "UPVC soundproof glazed windows and digital door locks",
      "Clubhouse with infinity splash pool and squash courts"
    ],
    "amenities": [
      { name: "Infinity Splash Pool", category: "Sports" },
      { name: "Smart Keyless Lock Entry", category: "Tech" },
      { name: "High-Speed Fiber Optics", category: "Tech" }
    ],
    "floor_plans": [
      {
        name: "3 BHK + 3 Toilet Premium",
        bhk: "3 BHK",
        area_sqft: 1510,
        carpet_area_sqft: 1058,
        price_inr: 9800000,
        price_formatted: "₹98 Lakh",
        image_url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80"
      }
    ],
    "connectivity": [
      { destination: "Delhi-Meerut Expressway", distance_km: 1.5, time_mins: 3, type: "Highway" },
      { destination: "Noida Electronic City Metro", distance_km: 15.0, time_mins: 16, type: "Metro" }
    ],
    "brochure_url": "/downloads/eligo.pdf",
    "rental_yield_pct": 5.1,
    "projected_roi_3yr_pct": 36.0
  },
  {
    "id": "prop-residential-plots-wave-city",
    "slug": "wave-city-freehold-residential-plots",
    "title": "Wave City Residential Plots",
    "subtitle": "Freehold Gated Villa Plots with Wide Roads & Smart Underground Infrastructure",
    "category": "Plots",
    "developer": "Wave Infratech High-Tech Township",
    "location": "Oakwood, Palmwood, Pinewood Enclaves, Wave City",
    "sector": "Sectors 2, 3, 6 & 7",
    "price_starting_inr": 7500000,
    "price_max_inr": 32000000,
    "price_starting_formatted": "₹75.0 Lakh*",
    "price_per_sqft": 5555,
    "configuration": "135, 194, 287, 404 & 500 Sq. Yd. Plots",
    "bhk_options": ["Plots / Custom Villa"],
    "rera_id": "UPRERAPRJ3917",
    "possession_date": "Immediate Possession",
    "construction_status": "Ready to Move",
    "area_range_sqft": "1,215 - 4,500 Sq. Ft.",
    "tags": ["Freehold Plots", "Immediate Registry", "Custom Villa Permitted", "Highest Capital Appreciation"],
    "is_featured": true,
    "is_hot_deal": true,
    "badge": "High Demand Plots",
    "hero_image": "/images/residential-plots.jpg",
    "gallery": [
      "/images/residential-plots.jpg",
      "/images/luxury-villa.webp"
    ],
    "description": "Construct your dream bespoke bungalow on official freehold plots within Wave City. Master-planned arterial roadways (30-60m wide), 100% underground drainage, sewage and fiber optics networks.",
    "key_highlights": [
      "Sizes: 135 Sq. Yd. up to 500 Sq. Yd.",
      "Clear title freehold plots with immediate registry",
      "G+3 floor construction sanctioned under modern building bylaws"
    ],
    "amenities": [
      { name: "60m Wide Boulevard Roads", category: "Infrastructure" },
      { name: "Underground Power Lines", category: "Eco" },
      { name: "Command Center Surveillance", category: "Security" }
    ],
    "floor_plans": [],
    "connectivity": [
      { destination: "Delhi Gate / Connaught Place", distance_km: 28.0, time_mins: 30, type: "Highway" },
      { destination: "Noida Sector 62", distance_km: 14.0, time_mins: 15, type: "Hub" }
    ],
    "brochure_url": "/downloads/plots.pdf",
    "rental_yield_pct": 3.8,
    "projected_roi_3yr_pct": 48.0
  },
  {
    "id": "prop-wave-galleria-commercial",
    "slug": "wave-galleria-commercial-sector-3",
    "title": "Wave Galleria Commercial",
    "subtitle": "5-Level Shopping Hub, High-Street Retail, Food Court & Corporate Suites",
    "category": "Commercial",
    "developer": "Wave Infratech Commercial",
    "location": "Sector 3, Wave City, NH-24, Ghaziabad",
    "sector": "Sector 3 / Main Boulevard",
    "price_starting_inr": 3800000,
    "price_max_inr": 18000000,
    "price_starting_formatted": "₹38.0 Lakh*",
    "price_per_sqft": 11500,
    "configuration": "Retail Shops, Food Outlets & Office Spaces",
    "bhk_options": ["Commercial / Retail"],
    "rera_id": "UPRERAPRJ2941",
    "possession_date": "Ready & Operational",
    "construction_status": "Ready to Move",
    "area_range_sqft": "180 - 1,200 Sq. Ft.",
    "tags": ["High Footfall", "Operational Commercial", "Captive 20k+ Population"],
    "is_featured": true,
    "is_hot_deal": false,
    "badge": "Operational Hub",
    "hero_image": "/images/commercial-retail.jpg",
    "gallery": [
      "/images/commercial-retail.jpg",
      "/images/luxury-apartments.jpg"
    ],
    "description": "Wave Galleria is the lifestyle nerve-center of Wave City. Houses functional supermarkets, pharmacy chains, multi-cuisine food courts, and boutique offices. PropertyKraft maintains its flagship advisory office right on the 2nd Floor (SF-102).",
    "key_highlights": [
      "PropertyKraft Head Office located here (SF-102)",
      "Captive footfall from over 3,000+ settled families",
      "High commercial yields up to 7.6% p.a."
    ],
    "amenities": [
      { name: "500+ Car Basement Parking", category: "Parking" },
      { name: "Food Court & Dining Terraces", category: "F&B" }
    ],
    "floor_plans": [],
    "connectivity": [
      { destination: "Delhi-Meerut Expressway", distance_km: 0.5, time_mins: 1, type: "Highway" }
    ],
    "brochure_url": "/downloads/galleria.pdf",
    "rental_yield_pct": 7.6,
    "projected_roi_3yr_pct": 45.0
  }
];

const FALLBACK_CATEGORIES = [
  {
    id: "apartments",
    slug: "apartments",
    name: "Luxury & Smart Apartments",
    count: 7,
    starting_price: "From ₹98.0 Lakh",
    description: "Jade County, Gaur NYC, Karyan Trevana, SKA Divine, SKA Imperia, Gulshan Empire & Wave Eligo.",
    image_url: "/images/jade-county.jpg",
    image: "/images/jade-county.jpg"
  },
  {
    id: "plots",
    slug: "plots",
    name: "Freehold Residential Plots",
    count: 1,
    starting_price: "From ₹75.0 Lakh",
    description: "Master-planned villa plots with wide roads, underground cabling & instant registry.",
    image_url: "/images/residential-plots.jpg",
    image: "/images/residential-plots.jpg"
  },
  {
    id: "villas",
    slug: "villas",
    name: "Luxury Villas & Floors",
    count: 2,
    starting_price: "From ₹65.0 Lakh",
    description: "Exclusive low-rise independent floors and signature Skyvillas with private terraces.",
    image_url: "/images/luxury-villa.webp",
    image: "/images/luxury-villa.webp"
  },
  {
    id: "commercial",
    slug: "commercial",
    name: "Commercial & High-Street Retail",
    count: 1,
    starting_price: "From ₹38.0 Lakh",
    description: "Prime high-street shops, food courts & corporate offices with assured high footfall.",
    image_url: "/images/commercial-retail.jpg",
    image: "/images/commercial-retail.jpg"
  }
];

const FALLBACK_TESTIMONIALS = [
  {
    id: "test-1",
    name: "Rahul Kumar",
    property_bought: "Wave City Residential",
    role: "Homebuyer",
    location: "Wave City, NH-24",
    rating: 5,
    text: "They made my home buying journey simple and stress-free. Their team understood my requirements and suggested the right property within my budget.",
    verified: true
  },
  {
    id: "test-2",
    name: "Akash Sharma",
    property_bought: "Wave City Luxury Homes",
    role: "Homebuyer",
    location: "Wave City, NH-24",
    rating: 5,
    text: "I was looking for a premium property in Wave City and the team helped me compare multiple options before making my decision. Very professional experience.",
    verified: true
  },
  {
    id: "test-3",
    name: "Priya Sharma",
    property_bought: "Wave City Apartment",
    role: "Homebuyer",
    location: "Wave City, NH-24",
    rating: 5,
    text: "The team was transparent, responsive and genuinely helpful throughout the property selection process. I would definitely recommend their service.",
    verified: true
  },
  {
    id: "test-4",
    name: "Manish Verma",
    property_bought: "Residential Plot",
    role: "Homebuyer",
    location: "Wave City, NH-24",
    rating: 5,
    text: "Excellent property guidance and quick communication. They helped me understand the project details clearly and made the overall buying process much easier.",
    verified: true
  },
  {
    id: "test-5",
    name: "Neha Singh",
    property_bought: "Wave City Floors",
    role: "Homebuyer",
    location: "Wave City, NH-24",
    rating: 5,
    text: "A trustworthy team with good knowledge of Wave City projects. They helped me find a property that matched my lifestyle and investment expectations.",
    verified: true
  }
];

const FALLBACK_FAQS = [
  {
    id: "faq-1",
    question: "Why should I invest in Wave City?",
    answer: "Wave City offers planned infrastructure across 4,200+ acres, premium residential projects, excellent 14-lane NH-24 connectivity, AI-enabled smart city features, underground utilities, and strong future growth potential."
  },
  {
    id: "faq-2",
    question: "Which projects are available in Wave City?",
    answer: "Popular projects include Jade County, Gaur NYC Residences, Karyan Trevana, SKA Divine, SKA Imperia, Gulshan Empire, Wave Veridia, Wave Eligo, and Wave Galleria Commercial."
  },
  {
    id: "faq-3",
    question: "Do you help with site visits?",
    answer: "Yes, our team assists with guided site visits, side-by-side project comparison, location briefing, bank loan assistance, and complete buying & documentation support."
  },
  {
    id: "faq-4",
    question: "Are plots and luxury apartments both available?",
    answer: "Yes, Wave City offers freehold residential plots (125 to 1000 Sq. Yds.), luxury 2/3/4 BHK apartments, independent floors, villas, and commercial spaces depending on your lifestyle and investment goals."
  },
  {
    id: "faq-5",
    question: "Can I get investment advice before booking?",
    answer: "Yes, our experts help you understand pricing, appreciation potential, project benefits, connectivity, and expected future ROI before you commit."
  }
];

export default function App() {
  const [properties, setProperties] = useState(FALLBACK_PROPERTIES);
  const [categories, setCategories] = useState(FALLBACK_CATEGORIES);
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);
  const [faqs, setFaqs] = useState(FALLBACK_FAQS);
  const [loading, setLoading] = useState(false);

  // Active filters and views
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPropertyForDetail, setSelectedPropertyForDetail] = useState(null);
  const [selectedPropertyForBrochure, setSelectedPropertyForBrochure] = useState(null);
  const [selectedPropertyForSiteVisit, setSelectedPropertyForSiteVisit] = useState(null);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [calculatorInitialPrice, setCalculatorInitialPrice] = useState(9800000);
  const [calculatorPropertyTitle, setCalculatorPropertyTitle] = useState(null);

  // Comparison state (Max 3 properties)
  const [comparisonIds, setComparisonIds] = useState([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState(false);

  // Load live data from FastAPI backend on mount
  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [propsData, catsData, testData, faqData] = await Promise.all([
          fetchProperties().catch(() => FALLBACK_PROPERTIES),
          fetchCategories().catch(() => FALLBACK_CATEGORIES),
          fetchTestimonials().catch(() => FALLBACK_TESTIMONIALS),
          fetchFAQs().catch(() => FALLBACK_FAQS)
        ]);

        if (propsData && propsData.length > 0) setProperties(propsData);
        if (catsData && catsData.length > 0) setCategories(catsData);
        if (testData && testData.length > 0) setTestimonials(testData);
        if (faqData && faqData.length > 0) setFaqs(faqData);
      } catch (err) {
        console.warn("Backend loading notice; using robust fallback cache:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  // Comparison helpers
  const toggleComparison = (property) => {
    const id = property.id;
    if (comparisonIds.includes(id)) {
      setComparisonIds(comparisonIds.filter(item => item !== id));
    } else {
      if (comparisonIds.length >= 3) {
        alert("You can compare up to 3 properties at a time. Please remove one to add another.");
        return;
      }
      setComparisonIds([...comparisonIds, id]);
    }
  };

  const removePropertyFromComparison = (id) => {
    setComparisonIds(comparisonIds.filter(item => item !== id));
  };

  const clearAllComparison = () => {
    setComparisonIds([]);
    setIsComparisonOpen(false);
  };

  const selectedComparisonProperties = properties.filter(
    p => comparisonIds.includes(p.id) || comparisonIds.includes(p.slug)
  );

  // Handlers for Modals
  const handleOpenCalculator = (property = null) => {
    if (property) {
      setCalculatorInitialPrice(property.price_starting_inr || 9800000);
      setCalculatorPropertyTitle(property.title);
    } else {
      setCalculatorInitialPrice(9800000);
      setCalculatorPropertyTitle(null);
    }
    setIsCalculatorOpen(true);
  };

  const handleHeroSearch = ({ search, category, budget }) => {
    if (category) setActiveCategory(category);
    // Auto-scroll handled inside Hero component
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "var(--bg-primary)" }}>
      {/* Top Navigation */}
      <Navbar
        comparisonCount={comparisonIds.length}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onOpenCalculator={() => handleOpenCalculator(null)}
        onOpenSiteVisit={(p) => setSelectedPropertyForSiteVisit(p || { title: "Complete Wave City VIP Tour" })}
        activeFilter={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      {/* Hero Section */}
      <Hero
        onSearch={handleHeroSearch}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenSiteVisit={(p) => setSelectedPropertyForSiteVisit(p || { title: "Complete Wave City VIP Tour" })}
      />

      {/* Strategic Category Showcase */}
      <CategoryShowcase
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      {/* Interactive Property Discovery Matrix */}
      <PropertyDiscovery
        properties={properties}
        loading={loading}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onSelectProperty={(prop) => setSelectedPropertyForDetail(prop)}
        onOpenBrochure={(prop) => setSelectedPropertyForBrochure(prop)}
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
        comparisonIds={comparisonIds}
        onToggleComparison={toggleComparison}
      />

      {/* 4,500-Acre Township Infrastructure Highlights */}
      <TownshipHighlights
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
      />

      {/* About Us & Leadership Team */}
      <AboutSection
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
      />

      {/* Complete Real Estate Solutions & Services */}
      <ServicesSection
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      {/* Why PropertyKraft & Luxury Residence Comparison */}
      <CompetitorAdvantage
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
      />

      {/* Verified Client Testimonials */}
      <Testimonials testimonials={testimonials} />

      {/* Frequently Asked Questions */}
      <FAQSection
        faqs={faqs}
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
      />

      {/* Luxury Footer */}
      <Footer
        onOpenSiteVisit={(prop) => setSelectedPropertyForSiteVisit(prop)}
        onOpenCalculator={() => handleOpenCalculator(null)}
      />

      {/* Floating Bottom Comparison Dock */}
      <ComparisonDock
        selectedProperties={selectedComparisonProperties}
        onOpenComparison={() => setIsComparisonOpen(true)}
        onRemoveProperty={removePropertyFromComparison}
        onClearAll={clearAllComparison}
      />

      {/* Property Detail Modal */}
      <PropertyDetailModal
        property={selectedPropertyForDetail}
        isOpen={Boolean(selectedPropertyForDetail)}
        onClose={() => setSelectedPropertyForDetail(null)}
        onOpenBrochure={(p) => setSelectedPropertyForBrochure(p)}
        onOpenSiteVisit={(p) => setSelectedPropertyForSiteVisit(p)}
        onOpenCalculator={(p) => handleOpenCalculator(p)}
        onToggleComparison={toggleComparison}
        isCompared={selectedPropertyForDetail ? comparisonIds.includes(selectedPropertyForDetail.id) : false}
      />

      {/* Side-by-Side Comparison Drawer */}
      <ComparisonDrawer
        selectedProperties={selectedComparisonProperties}
        isOpen={isComparisonOpen}
        onClose={() => setIsComparisonOpen(false)}
        onRemoveProperty={removePropertyFromComparison}
        onClearAll={clearAllComparison}
        onOpenSiteVisit={(p) => setSelectedPropertyForSiteVisit(p)}
        onOpenBrochure={(p) => setSelectedPropertyForBrochure(p)}
      />

      {/* Financial EMI & ROI Calculator Modal */}
      <CalculatorModal
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
        initialPrice={calculatorInitialPrice}
        propertyTitle={calculatorPropertyTitle}
        onOpenSiteVisit={(p) => setSelectedPropertyForSiteVisit(p)}
      />

      {/* Smart Brochure Download Modal */}
      <BrochureModal
        property={selectedPropertyForBrochure}
        isOpen={Boolean(selectedPropertyForBrochure)}
        onClose={() => setSelectedPropertyForBrochure(null)}
      />

      {/* Frictionless Guided Site Visit Modal */}
      <SiteVisitModal
        property={selectedPropertyForSiteVisit}
        allProperties={properties}
        isOpen={Boolean(selectedPropertyForSiteVisit)}
        onClose={() => setSelectedPropertyForSiteVisit(null)}
      />
    </div>
  );
}
