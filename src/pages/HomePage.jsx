// ============================================================
// FILE: src/pages/HomePage.jsx
// PAGE: Cover / Landing Page (Step 1 of the project)
// ============================================================

import React, { useState, useEffect } from "react";

// ── Inline styles as CSS-in-JS for standalone preview ────────────────────────
// In the full project, move these to src/styles/index.css
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700;900&family=Outfit:wght@300;400;500;600&display=swap');

  *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --cream: #F8F4EE;
    --warm-white: #FDFAF6;
    --sand: #E8DDD0;
    --brown: #8B6E52;
    --dark-brown: #3D2B1F;
    --forest: #2C4A3E;
    --forest-light: #3D6B5C;
    --gold: #C9974A;
    --gold-light: #E8B97A;
    --terra: #C45B3A;
    --text: #1A1410;
    --text-mid: #5C4A3A;
    --text-light: #9A8878;
    --border: rgba(139,110,82,0.15);
    --nav-h: 76px;
  }

  html { scroll-behavior: smooth; font-size: 16px; }
  body {
    font-family: 'Outfit', sans-serif;
    background: var(--warm-white);
    color: var(--text);
    overflow-x: hidden;
  }

  /* ── NAVBAR ── */
  .navbar {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    height: var(--nav-h);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 56px;
    background: rgba(253,250,246,0.88);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--border);
    transition: background 0.3s;
  }
  .navbar.scrolled { background: rgba(253,250,246,0.98); box-shadow: 0 2px 24px rgba(0,0,0,0.06); }
  .nav-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.75rem; font-weight: 700; color: var(--dark-brown); letter-spacing: 0.5px; cursor: pointer; }
  .nav-logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 36px; align-items: center; }
  .nav-link { font-size: 0.875rem; font-weight: 500; color: var(--text-mid); cursor: pointer; letter-spacing: 0.3px; transition: color 0.2s; text-decoration: none; position: relative; }
  .nav-link::after { content: ''; position: absolute; bottom: -3px; left: 0; width: 0; height: 1.5px; background: var(--gold); transition: width 0.25s; }
  .nav-link:hover { color: var(--dark-brown); }
  .nav-link:hover::after { width: 100%; }
  .nav-actions { display: flex; gap: 12px; align-items: center; }
  .btn { padding: 10px 22px; border-radius: 6px; font-family: 'Outfit', sans-serif; font-weight: 600; font-size: 0.85rem; cursor: pointer; transition: all 0.2s; border: none; letter-spacing: 0.2px; }
  .btn-ghost { background: transparent; color: var(--dark-brown); border: 1.5px solid var(--border); }
  .btn-ghost:hover { border-color: var(--brown); color: var(--dark-brown); }
  .btn-filled { background: var(--dark-brown); color: var(--cream); }
  .btn-filled:hover { background: var(--forest); }
  .btn-gold { background: var(--gold); color: #fff; }
  .btn-gold:hover { background: var(--gold-light); }
  .btn-lg { padding: 14px 36px; font-size: 0.95rem; }
  .btn-outline-cream { background: transparent; border: 1.5px solid rgba(255,255,255,0.5); color: #fff; }
  .btn-outline-cream:hover { background: rgba(255,255,255,0.12); }

  /* ── HERO ── */
  .hero {
    min-height: 100vh;
    position: relative;
    display: flex;
    align-items: center;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: linear-gradient(160deg, #1a2e1f 0%, #2C4A3E 35%, #3D2B1F 70%, #1A1410 100%);
  }
  /* Decorative circles */
  .hero-circle-1 {
    position: absolute; top: -120px; right: -80px;
    width: 600px; height: 600px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,151,74,0.12) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-circle-2 {
    position: absolute; bottom: -100px; left: -100px;
    width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, rgba(44,74,62,0.5) 0%, transparent 70%);
    pointer-events: none;
  }
  /* Grid texture overlay */
  .hero-grain {
    position: absolute; inset: 0; opacity: 0.03;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    background-size: 200px;
  }
  .hero-image-col {
    position: absolute; right: 0; top: 0; bottom: 0;
    width: 52%;
    clip-path: polygon(8% 0%, 100% 0%, 100% 100%, 0% 100%);
    overflow: hidden;
  }
  .hero-image-inner {
    width: 100%; height: 100%;
    background: linear-gradient(135deg, #2a5a40 0%, #1e3d4f 40%, #3d2a1e 80%, #1a2e1f 100%);
    position: relative;
  }
  /* Decorative photo mosaic effect */
  .photo-mosaic {
    position: absolute; inset: 0;
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: 1fr 1fr;
    gap: 3px;
    opacity: 0.6;
  }
  .photo-tile { overflow: hidden; }
  .photo-tile-1 { background: linear-gradient(135deg, #1e5f3f, #2d8a5e); }
  .photo-tile-2 { background: linear-gradient(135deg, #1e3a5f, #2d5a8e); }
  .photo-tile-3 { background: linear-gradient(135deg, #5f3a1e, #8e5a2d); }
  .photo-tile-4 { background: linear-gradient(135deg, #3a1e5f, #5a2d8e); }
  .hero-image-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(26,20,16,0.7) 0%, rgba(26,20,16,0.1) 60%, transparent 100%);
  }
  /* Floating destination cards */
  .float-card {
    position: absolute;
    background: rgba(253,250,246,0.12);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 14px;
    padding: 14px 18px;
    color: #fff;
    animation: floatY 4s ease-in-out infinite;
  }
  .float-card-1 { top: 22%; right: 6%; animation-delay: 0s; }
  .float-card-2 { bottom: 28%; right: 28%; animation-delay: 1.5s; }
  .float-card-label { font-size: 0.7rem; opacity: 0.7; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 3px; }
  .float-card-value { font-family: 'Cormorant Garamond', serif; font-size: 1.15rem; font-weight: 700; }
  .float-card-sub { font-size: 0.72rem; opacity: 0.6; margin-top: 2px; }
  @keyframes floatY { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

  .hero-content {
    position: relative; z-index: 2;
    padding: 0 56px;
    max-width: 640px;
    padding-top: var(--nav-h);
  }
  .hero-eyebrow {
    display: inline-flex; align-items: center; gap: 10px;
    background: rgba(201,151,74,0.15);
    border: 1px solid rgba(201,151,74,0.3);
    border-radius: 100px;
    padding: 6px 16px 6px 8px;
    margin-bottom: 28px;
    animation: fadeUp 0.6s ease both;
  }
  .hero-eyebrow-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); }
  .hero-eyebrow span { font-size: 0.75rem; color: var(--gold-light); font-weight: 500; letter-spacing: 0.8px; text-transform: uppercase; }
  .hero-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: clamp(3rem, 5.5vw, 5rem);
    font-weight: 700;
    line-height: 1.08;
    color: #fff;
    margin-bottom: 24px;
    animation: fadeUp 0.6s 0.1s ease both;
  }
  .hero-title em { color: var(--gold-light); font-style: italic; }
  .hero-subtitle {
    font-size: 1rem;
    color: rgba(255,255,255,0.65);
    line-height: 1.75;
    margin-bottom: 40px;
    font-weight: 300;
    animation: fadeUp 0.6s 0.2s ease both;
  }
  .hero-cta {
    display: flex; gap: 14px; flex-wrap: wrap;
    animation: fadeUp 0.6s 0.3s ease both;
  }
  .hero-stats {
    display: flex; gap: 0; margin-top: 60px;
    border-top: 1px solid rgba(255,255,255,0.1);
    padding-top: 36px;
    animation: fadeUp 0.6s 0.4s ease both;
  }
  .hero-stat { flex: 1; padding-right: 32px; border-right: 1px solid rgba(255,255,255,0.1); margin-right: 32px; }
  .hero-stat:last-child { border-right: none; margin-right: 0; }
  .hero-stat-num { font-family: 'Cormorant Garamond', serif; font-size: 2.2rem; font-weight: 700; color: var(--gold-light); line-height: 1; }
  .hero-stat-label { font-size: 0.75rem; color: rgba(255,255,255,0.5); margin-top: 5px; letter-spacing: 0.5px; }

  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(24px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── SEARCH BAR ── */
  .search-section {
    background: var(--warm-white);
    padding: 0 56px;
    margin-top: -1px;
  }
  .search-card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 28px 32px;
    box-shadow: 0 8px 48px rgba(0,0,0,0.06);
    display: flex;
    gap: 0;
    align-items: flex-end;
    transform: translateY(-40px);
  }
  .search-field { flex: 1; padding: 0 24px 0 0; border-right: 1px solid var(--border); margin-right: 24px; }
  .search-field:last-of-type { border-right: none; margin-right: 0; }
  .search-label { display: block; font-size: 0.7rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1.2px; color: var(--text-light); margin-bottom: 8px; }
  .search-input {
    width: 100%; background: none; border: none; outline: none;
    font-family: 'Outfit', sans-serif; font-size: 0.95rem; font-weight: 500;
    color: var(--text); padding: 0;
  }
  .search-input::placeholder { color: var(--text-light); font-weight: 400; }
  .search-select {
    width: 100%; background: none; border: none; outline: none;
    font-family: 'Outfit', sans-serif; font-size: 0.95rem; font-weight: 500;
    color: var(--text); padding: 0; cursor: pointer;
    appearance: none;
  }
  .search-btn {
    flex-shrink: 0;
    background: var(--dark-brown); color: #fff;
    border: none; border-radius: 12px;
    padding: 16px 28px;
    font-family: 'Outfit', sans-serif; font-size: 0.9rem; font-weight: 600;
    cursor: pointer; transition: background 0.2s;
    display: flex; align-items: center; gap: 8px; white-space: nowrap;
  }
  .search-btn:hover { background: var(--forest); }

  /* ── SECTION COMMONS ── */
  .section { padding: 80px 56px; }
  .section-alt { background: var(--cream); }
  .section-header { text-align: center; margin-bottom: 56px; }
  .section-tag { display: inline-block; font-size: 0.72rem; font-weight: 600; text-transform: uppercase; letter-spacing: 2px; color: var(--gold); margin-bottom: 12px; }
  .section-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2rem, 3.5vw, 3rem); font-weight: 700; color: var(--dark-brown); margin-bottom: 14px; }
  .section-sub { font-size: 0.95rem; color: var(--text-light); max-width: 480px; margin: 0 auto; line-height: 1.75; }

  /* ── FEATURED TOURS ── */
  .tours-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .tour-card {
    background: #fff;
    border-radius: 18px;
    overflow: hidden;
    border: 1px solid var(--border);
    transition: transform 0.3s, box-shadow 0.3s;
    cursor: pointer;
  }
  .tour-card:hover { transform: translateY(-6px); box-shadow: 0 24px 64px rgba(0,0,0,0.1); }
  .tour-card-img {
    height: 228px;
    position: relative;
    overflow: hidden;
  }
  .tour-img-bg { width: 100%; height: 100%; transition: transform 0.5s; }
  .tour-card:hover .tour-img-bg { transform: scale(1.07); }
  .tour-cat-badge {
    position: absolute; top: 14px; left: 14px;
    background: rgba(253,250,246,0.92);
    border-radius: 100px; padding: 4px 12px;
    font-size: 0.7rem; font-weight: 600; color: var(--dark-brown);
    letter-spacing: 0.5px; text-transform: uppercase;
  }
  .tour-fav {
    position: absolute; top: 14px; right: 14px;
    background: rgba(255,255,255,0.85); border: none;
    border-radius: 50%; width: 34px; height: 34px;
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 1rem; transition: background 0.2s;
  }
  .tour-fav:hover { background: #fff; }
  .tour-card-body { padding: 20px; }
  .tour-loc { font-size: 0.75rem; font-weight: 600; color: var(--gold); text-transform: uppercase; letter-spacing: 0.8px; margin-bottom: 6px; }
  .tour-name { font-family: 'Cormorant Garamond', serif; font-size: 1.2rem; font-weight: 700; color: var(--dark-brown); margin-bottom: 10px; line-height: 1.3; }
  .tour-meta { display: flex; gap: 14px; margin-bottom: 16px; flex-wrap: wrap; }
  .tour-meta-item { display: flex; align-items: center; gap: 5px; font-size: 0.78rem; color: var(--text-light); }
  .tour-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--border); }
  .tour-price { font-family: 'Cormorant Garamond', serif; font-size: 1.5rem; font-weight: 700; color: var(--dark-brown); }
  .tour-price span { font-family: 'Outfit', sans-serif; font-size: 0.75rem; color: var(--text-light); font-weight: 400; }
  .tour-rating { display: flex; align-items: center; gap: 4px; font-size: 0.8rem; color: var(--text-light); }
  .star { color: #E8A020; }

  /* ── DESTINATIONS ── */
  .dest-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
  .dest-card {
    border-radius: 16px; overflow: hidden;
    position: relative; cursor: pointer;
    transition: transform 0.3s;
  }
  .dest-card:hover { transform: scale(1.03); }
  .dest-card:first-child { grid-row: span 2; border-radius: 20px; }
  .dest-bg { width: 100%; height: 200px; position: relative; }
  .dest-card:first-child .dest-bg { height: 100%; }
  .dest-overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(26,20,16,0.75) 0%, transparent 60%); }
  .dest-info { position: absolute; bottom: 18px; left: 18px; color: #fff; z-index: 1; }
  .dest-name { font-family: 'Cormorant Garamond', serif; font-size: 1.25rem; font-weight: 700; }
  .dest-count { font-size: 0.75rem; opacity: 0.75; margin-top: 2px; }

  /* ── WHY US ── */
  .why-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .why-card {
    background: #fff;
    border-radius: 18px;
    padding: 32px 26px;
    border: 1px solid var(--border);
    transition: transform 0.25s, box-shadow 0.25s;
  }
  .why-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.07); }
  .why-icon { font-size: 2.2rem; margin-bottom: 18px; }
  .why-title { font-family: 'Cormorant Garamond', serif; font-size: 1.1rem; font-weight: 700; color: var(--dark-brown); margin-bottom: 10px; }
  .why-desc { font-size: 0.85rem; color: var(--text-light); line-height: 1.75; }

  /* ── TESTIMONIALS ── */
  .testimonial-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .testimonial-card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 18px;
    padding: 28px;
  }
  .testimonial-stars { color: #E8A020; font-size: 0.9rem; margin-bottom: 14px; }
  .testimonial-text { font-size: 0.9rem; color: var(--text-mid); line-height: 1.8; margin-bottom: 20px; font-style: italic; }
  .testimonial-author { display: flex; align-items: center; gap: 12px; }
  .testimonial-avatar { width: 42px; height: 42px; border-radius: 50%; background: var(--sand); display: flex; align-items: center; justify-content: center; font-size: 1.1rem; }
  .testimonial-name { font-weight: 600; font-size: 0.9rem; color: var(--dark-brown); }
  .testimonial-trip { font-size: 0.75rem; color: var(--text-light); margin-top: 1px; }

  /* ── CTA BANNER ── */
  .cta-banner {
    margin: 0 56px;
    border-radius: 24px;
    background: linear-gradient(135deg, var(--dark-brown) 0%, var(--forest) 60%, #1a2e1f 100%);
    padding: 72px 72px;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 40px;
  }
  .cta-deco { position: absolute; right: -60px; top: -60px; width: 360px; height: 360px; border-radius: 50%; background: radial-gradient(circle, rgba(201,151,74,0.15) 0%, transparent 70%); }
  .cta-deco-2 { position: absolute; left: 40%; bottom: -80px; width: 280px; height: 280px; border-radius: 50%; background: radial-gradient(circle, rgba(44,74,62,0.4) 0%, transparent 70%); }
  .cta-text { position: relative; z-index: 1; }
  .cta-text h2 { font-family: 'Cormorant Garamond', serif; font-size: clamp(1.8rem, 3vw, 2.8rem); font-weight: 700; color: #fff; margin-bottom: 12px; }
  .cta-text p { font-size: 0.95rem; color: rgba(255,255,255,0.65); line-height: 1.7; max-width: 420px; }
  .cta-actions { position: relative; z-index: 1; display: flex; gap: 14px; flex-shrink: 0; flex-wrap: wrap; }

  /* ── FOOTER ── */
  .footer { background: var(--dark-brown); padding: 64px 56px 32px; }
  .footer-top { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 56px; }
  .footer-brand h3 { font-family: 'Cormorant Garamond', serif; font-size: 1.75rem; font-weight: 700; color: var(--gold-light); margin-bottom: 14px; }
  .footer-brand p { font-size: 0.85rem; color: rgba(255,255,255,0.45); line-height: 1.85; max-width: 260px; }
  .footer-socials { display: flex; gap: 10px; margin-top: 24px; }
  .social-btn { width: 36px; height: 36px; border-radius: 50%; background: rgba(255,255,255,0.08); border: none; cursor: pointer; color: rgba(255,255,255,0.5); font-size: 0.85rem; transition: background 0.2s; display: flex; align-items: center; justify-content: center; }
  .social-btn:hover { background: rgba(201,151,74,0.3); color: var(--gold-light); }
  .footer-col h4 { font-size: 0.78rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1.5px; color: rgba(255,255,255,0.5); margin-bottom: 20px; }
  .footer-link { display: block; font-size: 0.87rem; color: rgba(255,255,255,0.45); margin-bottom: 10px; cursor: pointer; transition: color 0.2s; text-decoration: none; }
  .footer-link:hover { color: var(--gold-light); }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding-top: 28px; display: flex; justify-content: space-between; align-items: center; flex-wrap: gap; }
  .footer-bottom p { font-size: 0.8rem; color: rgba(255,255,255,0.3); }
  .footer-bottom-links { display: flex; gap: 24px; }

  /* ── RESPONSIVE ── */
  @media (max-width: 1024px) {
    .tours-grid { grid-template-columns: repeat(2, 1fr); }
    .why-grid { grid-template-columns: repeat(2, 1fr); }
    .dest-grid { grid-template-columns: repeat(2, 1fr); }
    .dest-card:first-child { grid-row: auto; }
    .testimonial-grid { grid-template-columns: 1fr 1fr; }
    .footer-top { grid-template-columns: 1fr 1fr; }
    .hero-image-col { width: 45%; opacity: 0.5; }
    .cta-banner { padding: 48px 40px; }
  }

  @media (max-width: 768px) {
    .navbar { padding: 0 24px; }
    .nav-links { display: none; }
    .section { padding: 60px 24px; }
    .search-section { padding: 0 24px; }
    .search-card { flex-direction: column; gap: 20px; }
    .search-field { border-right: none; padding-right: 0; margin-right: 0; border-bottom: 1px solid var(--border); padding-bottom: 16px; }
    .search-field:last-of-type { border-bottom: none; }
    .hero-content { padding: 0 24px; padding-top: var(--nav-h); }
    .hero-image-col { display: none; }
    .tours-grid { grid-template-columns: 1fr; }
    .why-grid { grid-template-columns: 1fr 1fr; }
    .testimonial-grid { grid-template-columns: 1fr; }
    .footer { padding: 48px 24px 24px; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 32px; }
    .cta-banner { margin: 0 24px; padding: 40px 28px; flex-direction: column; text-align: center; }
    .cta-text p { max-width: 100%; }
    .cta-actions { justify-content: center; }
    .hero-stats { gap: 0; }
    .hero-stat { padding-right: 16px; margin-right: 16px; }
    .dest-grid { grid-template-columns: 1fr 1fr; }
  }
`;

// ── MOCK DATA ────────────────────────────────────────────────────────────────
// In the full project this comes from: src/data/mockData.js
const TOURS = [
  { id: 1, title: "Bali Sacred Temples & Rice Terraces", location: "Bali, Indonesia", duration: "8 Days", group: "12", price: 1299, rating: 4.9, reviews: 284, category: "Cultural", color1: "#1e5f3f", color2: "#2d8a5e", emoji: "🌿" },
  { id: 2, title: "Swiss Alps Adventure Tour", location: "Switzerland", duration: "6 Days", group: "8", price: 2199, rating: 4.8, reviews: 196, category: "Adventure", color1: "#1e3a5f", color2: "#2d5a8e", emoji: "⛰️" },
  { id: 3, title: "Greek Islands Sailing Odyssey", location: "Greece", duration: "9 Days", group: "16", price: 1899, rating: 4.8, reviews: 258, category: "Beach", color1: "#1e3a5f", color2: "#1e6090", emoji: "⛵" },
];

const DESTINATIONS = [
  { name: "Bali", tours: 12, color1: "#1e5f3f", color2: "#0d3d27", emoji: "🌴" },
  { name: "Japan", tours: 15, color1: "#5f1e3a", color2: "#3d0d22", emoji: "⛩️" },
  { name: "Switzerland", tours: 8, color1: "#1e3a5f", color2: "#0d2240", emoji: "🏔️" },
  { name: "Morocco", tours: 9, color1: "#5f3a1e", color2: "#3d220d", emoji: "🕌" },
  { name: "Patagonia", tours: 5, color1: "#1a3a1e", color2: "#0d2210", emoji: "🦅" },
];

const TESTIMONIALS = [
  { text: "WanderLux turned our dream trip to Japan into an extraordinary reality. Every detail was perfect — from the ryokan stays to the sakura viewing spots. Absolutely magical.", name: "Sarah M.", trip: "Japan Cherry Blossom Tour", avatar: "👩" },
  { text: "The Patagonia trek was the adventure of a lifetime. Our guide was incredible and the camp under the stars was unforgettable. Cannot recommend WanderLux enough!", name: "James K.", trip: "Patagonia End of the World Trek", avatar: "👨" },
  { text: "From booking to the final farewell, WanderLux delivered flawlessly. The Bali itinerary struck the perfect balance of culture, nature, and relaxation.", name: "Priya S.", trip: "Bali Temples & Rice Terraces", avatar: "👩‍🦱" },
];

// ── COMPONENT ────────────────────────────────────────────────────────────────
export default function HomePage({ setPage, onBook }) {
  const [scrolled, setScrolled] = useState(false);
  const [favs, setFavs] = useState([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleFav = (id) =>
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  // Inject styles
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = css;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <div className="nav-logo">
          Wander<span>Lux</span>
        </div>
        <div className="nav-links">
          <span className="nav-link">Home</span>
          <span className="nav-link" onClick={() => setPage?.("tours")}>Tours</span>
          <span className="nav-link" onClick={() => setPage?.("destinations")}>Destinations</span>
          <span className="nav-link">About</span>
          <span className="nav-link">Contact</span>
        </div>
        <div className="nav-actions">
          <button className="btn btn-ghost" onClick={() => setPage?.("login")}>Sign In</button>
          <button className="btn btn-filled" onClick={() => setPage?.("register")}>Get Started</button>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grain" />
        <div className="hero-circle-1" />
        <div className="hero-circle-2" />

        {/* Right image column */}
        <div className="hero-image-col">
          <div className="hero-image-inner">
            <div className="photo-mosaic">
              <div className="photo-tile photo-tile-1" />
              <div className="photo-tile photo-tile-2" />
              <div className="photo-tile photo-tile-3" />
              <div className="photo-tile photo-tile-4" />
            </div>
            <div className="hero-image-overlay" />
          </div>
          {/* Floating cards */}
          <div className="float-card float-card-1">
            <div className="float-card-label">Next Departure</div>
            <div className="float-card-value">Bali, Indonesia</div>
            <div className="float-card-sub">✈️ March 10, 2025 · 14 spots left</div>
          </div>
          <div className="float-card float-card-2">
            <div className="float-card-label">Top Rated</div>
            <div className="float-card-value">⭐ 4.9 / 5.0</div>
            <div className="float-card-sub">Based on 2,800+ reviews</div>
          </div>
        </div>

        {/* Left content */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-dot" />
            <span>Trusted by 50,000+ Travelers Worldwide</span>
          </div>
          <h1 className="hero-title">
            Discover the World's<br />
            <em>Hidden Wonders</em>
          </h1>
          <p className="hero-subtitle">
            Expertly crafted journeys to the world's most extraordinary destinations.
            From sacred temples to untamed wilderness — your adventure begins here.
          </p>
          <div className="hero-cta">
            <button className="btn btn-gold btn-lg" onClick={() => setPage?.("tours")}>
              Explore Tours →
            </button>
            <button className="btn btn-outline-cream btn-lg">
              ▶ Watch Film
            </button>
          </div>
          <div className="hero-stats">
            {[
              { num: "500+", label: "Curated Tours" },
              { num: "80+", label: "Countries" },
              { num: "50K+", label: "Happy Travelers" },
              { num: "15yr", label: "Experience" },
            ].map((s) => (
              <div key={s.label} className="hero-stat">
                <div className="hero-stat-num">{s.num}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEARCH BAR ── */}
      <div className="search-section">
        <div className="search-card">
          <div className="search-field">
            <label className="search-label">Destination</label>
            <input className="search-input" placeholder="Where do you want to go?" />
          </div>
          <div className="search-field">
            <label className="search-label">Category</label>
            <select className="search-select">
              <option>All Categories</option>
              <option>Adventure</option>
              <option>Cultural</option>
              <option>Beach</option>
              <option>Safari</option>
            </select>
          </div>
          <div className="search-field">
            <label className="search-label">Duration</label>
            <select className="search-select">
              <option>Any Duration</option>
              <option>1–5 Days</option>
              <option>6–10 Days</option>
              <option>11+ Days</option>
            </select>
          </div>
          <div className="search-field">
            <label className="search-label">Guests</label>
            <select className="search-select">
              <option>1 Guest</option>
              <option>2 Guests</option>
              <option>3–4 Guests</option>
              <option>5+ Guests</option>
            </select>
          </div>
          <button className="search-btn" onClick={() => setPage?.("tours")}>
            🔍 Search Tours
          </button>
        </div>
      </div>

      {/* ── FEATURED TOURS ── */}
      <section className="section">
        <div className="section-header">
          <div className="section-tag">🌟 Top Picks</div>
          <h2 className="section-title">Featured Tours</h2>
          <p className="section-sub">Hand-picked experiences loved by thousands of travelers around the globe.</p>
        </div>
        <div className="tours-grid">
          {TOURS.map((tour) => (
            <div key={tour.id} className="tour-card" onClick={() => onBook?.(tour)}>
              <div className="tour-card-img">
                <div
                  className="tour-img-bg"
                  style={{ background: `linear-gradient(135deg, ${tour.color1}, ${tour.color2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "4rem", opacity: 0.85 }}
                >
                  {tour.emoji}
                </div>
                <div className="tour-cat-badge">{tour.category}</div>
                <button className="tour-fav" onClick={(e) => { e.stopPropagation(); toggleFav(tour.id); }}>
                  {favs.includes(tour.id) ? "❤️" : "🤍"}
                </button>
              </div>
              <div className="tour-card-body">
                <div className="tour-loc">📍 {tour.location}</div>
                <div className="tour-name">{tour.title}</div>
                <div className="tour-meta">
                  <div className="tour-meta-item">📅 {tour.duration}</div>
                  <div className="tour-meta-item">👥 Max {tour.group}</div>
                </div>
                <div className="tour-footer">
                  <div className="tour-price">
                    ${tour.price.toLocaleString()}<span> /person</span>
                  </div>
                  <div className="tour-rating">
                    <span className="star">★</span> {tour.rating} ({tour.reviews})
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 44 }}>
          <button className="btn btn-ghost btn-lg" onClick={() => setPage?.("tours")}>
            View All Tours →
          </button>
        </div>
      </section>

      {/* ── POPULAR DESTINATIONS ── */}
      <section className="section section-alt">
        <div className="section-header">
          <div className="section-tag">🗺️ Explore</div>
          <h2 className="section-title">Popular Destinations</h2>
          <p className="section-sub">Our most sought-after destinations, each offering unique and unforgettable experiences.</p>
        </div>
        <div className="dest-grid">
          {DESTINATIONS.map((d, i) => (
            <div key={d.name} className="dest-card" onClick={() => setPage?.("tours")}>
              <div
                className="dest-bg"
                style={{
                  background: `linear-gradient(135deg, ${d.color1}, ${d.color2})`,
                  height: i === 0 ? "100%" : 200,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: i === 0 ? "5rem" : "3.5rem",
                }}
              >
                {d.emoji}
              </div>
              <div className="dest-overlay" />
              <div className="dest-info">
                <div className="dest-name">{d.name}</div>
                <div className="dest-count">{d.tours} tours available</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHY US ── */}
      <section className="section">
        <div className="section-header">
          <div className="section-tag">💎 Why WanderLux</div>
          <h2 className="section-title">Travel with Confidence</h2>
          <p className="section-sub">We've perfected every detail so you can focus on what matters — the journey itself.</p>
        </div>
        <div className="why-grid">
          {[
            { icon: "🏆", title: "Award-Winning Guides", desc: "Our local expert guides have won international recognition for their storytelling, knowledge, and genuine passion." },
            { icon: "🛡️", title: "100% Safe Travels", desc: "Comprehensive travel insurance, 24/7 emergency support, and rigorous safety protocols on every single tour." },
            { icon: "💚", title: "Sustainable Tourism", desc: "We partner with local communities and offset all carbon emissions, leaving destinations better than we found them." },
            { icon: "💳", title: "Flexible Payment", desc: "Book with just a 20% deposit and pay the rest up to 30 days before departure. Free cancellation within 48 hours." },
          ].map((w) => (
            <div key={w.title} className="why-card">
              <div className="why-icon">{w.icon}</div>
              <div className="why-title">{w.title}</div>
              <div className="why-desc">{w.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section section-alt">
        <div className="section-header">
          <div className="section-tag">💬 Traveler Stories</div>
          <h2 className="section-title">What Our Travelers Say</h2>
          <p className="section-sub">Real stories from real adventurers who trusted WanderLux with their dream journeys.</p>
        </div>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="testimonial-card">
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.avatar}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-trip">{t.trip}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <div style={{ padding: "80px 0" }}>
        <div className="cta-banner">
          <div className="cta-deco" />
          <div className="cta-deco-2" />
          <div className="cta-text">
            <h2>Ready for Your Next Adventure?</h2>
            <p>Join 50,000+ travelers who have discovered the world with WanderLux. Your extraordinary journey is just one click away.</p>
          </div>
          <div className="cta-actions">
            <button className="btn btn-gold btn-lg" onClick={() => setPage?.("tours")}>Browse All Tours</button>
            <button className="btn btn-outline-cream btn-lg" onClick={() => setPage?.("register")}>Create Free Account</button>
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>WanderLux</h3>
            <p>Creating extraordinary travel experiences since 2009. Every journey should be transformative, sustainable, and truly unforgettable.</p>
            <div className="footer-socials">
              {["f", "𝕏", "in", "▶"].map((s) => (
                <button key={s} className="social-btn">{s}</button>
              ))}
            </div>
          </div>
          {[
            { heading: "Tours", links: ["Adventure", "Cultural", "Beach", "Safari", "City Breaks"] },
            { heading: "Company", links: ["About Us", "Our Team", "Careers", "Sustainability", "Press"] },
            { heading: "Support", links: ["Help Center", "Booking FAQs", "Cancellation Policy", "Travel Insurance", "Contact Us"] },
          ].map((col) => (
            <div key={col.heading} className="footer-col">
              <h4>{col.heading}</h4>
              {col.links.map((l) => <span key={l} className="footer-link">{l}</span>)}
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© 2025 WanderLux. All rights reserved.</p>
          <div className="footer-bottom-links">
            <span className="footer-link">Privacy Policy</span>
            <span className="footer-link">Terms of Service</span>
            <span className="footer-link">Cookie Policy</span>
          </div>
        </div>
      </footer>
    </>
  );
}
