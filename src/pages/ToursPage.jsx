import React, { useEffect, useMemo, useState } from "react";
import { TOURS } from "../data/mockData";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Outfit:wght@300;400;500;600&display=swap');

:root {
  --warm-white: #FDFAF6;
  --cream: #F8F4EE;
  --brown: #8B6E52;
  --dark-brown: #3D2B1F;
  --forest: #2C4A3E;
  --gold: #C9974A;
  --gold-light: #E8B97A;
}

.tp-wrap { min-height: 100vh; background: var(--warm-white); font-family: 'Outfit', sans-serif; color: #1A1410; }
.tp-hero {
  background: linear-gradient(140deg, #1A2E1F 0%, var(--forest) 45%, var(--dark-brown) 100%);
  color: #fff;
  padding: 34px 56px 78px;
}
.tp-nav { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 38px; }
.tp-logo { font-family: 'Cormorant Garamond', serif; font-size: 1.75rem; font-weight: 700; cursor: pointer; }
.tp-logo span { color: var(--gold-light); }
.tp-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.tp-btn {
  border: none; border-radius: 8px; padding: 10px 16px; cursor: pointer;
  font-family: 'Outfit', sans-serif; font-size: .84rem; font-weight: 600;
}
.tp-btn-fill { background: var(--gold); color: #fff; }
.tp-btn-fill:hover { background: #B98636; }
.tp-btn-out { background: transparent; border: 1.5px solid rgba(255,255,255,0.4); color: #fff; }
.tp-btn-out:hover { background: rgba(255,255,255,0.12); }

.tp-title { font-family: 'Cormorant Garamond', serif; font-size: clamp(2.2rem, 5vw, 3.8rem); margin: 0 0 10px; }
.tp-sub { margin: 0; max-width: 740px; color: rgba(255,255,255,0.7); line-height: 1.7; }

.tp-main { margin-top: -44px; padding: 0 56px 66px; }
.tp-filter {
  background: #fff; border: 1px solid rgba(139,110,82,0.15); border-radius: 16px; padding: 18px;
  box-shadow: 0 12px 40px rgba(0,0,0,0.08); display: grid; gap: 12px; grid-template-columns: 2fr 1fr 1fr 1fr;
}
.tp-filter input, .tp-filter select {
  width: 100%; border: 1px solid rgba(139,110,82,0.2); border-radius: 8px; background: #fff; color: #1a1410;
  padding: 11px 12px; outline: none; font-family: 'Outfit', sans-serif;
}
.tp-filter input:focus, .tp-filter select:focus { border-color: var(--gold); }

.tp-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; margin-top: 24px; }
.tp-card {
  background: #fff; border: 1px solid rgba(139,110,82,0.15); border-radius: 18px; overflow: hidden;
  transition: transform .25s, box-shadow .25s;
}
.tp-card:hover { transform: translateY(-5px); box-shadow: 0 18px 42px rgba(0,0,0,0.1); }
.tp-cover {
  height: 190px; display: flex; align-items: center; justify-content: center;
  font-size: 3.3rem; position: relative;
}
.tp-badge {
  position: absolute; top: 12px; left: 12px; border-radius: 999px; padding: 4px 10px;
  font-size: .68rem; font-weight: 600; letter-spacing: .6px; text-transform: uppercase;
  background: rgba(253,250,246,0.92); color: #3d2b1f;
}
.tp-body { padding: 18px; }
.tp-loc { font-size: .76rem; text-transform: uppercase; letter-spacing: .7px; color: var(--gold); font-weight: 600; margin-bottom: 8px; }
.tp-name { margin: 0 0 9px; font-size: 1.05rem; line-height: 1.45; font-family: 'Cormorant Garamond', serif; }
.tp-meta { display: flex; gap: 14px; flex-wrap: wrap; color: #7f6b58; font-size: .8rem; margin-bottom: 14px; }
.tp-bottom {
  display: flex; justify-content: space-between; align-items: center; border-top: 1px solid rgba(139,110,82,0.15); padding-top: 14px;
}
.tp-price { font-family: 'Cormorant Garamond', serif; font-size: 1.45rem; font-weight: 700; color: var(--dark-brown); }
.tp-price span { font-size: .75rem; font-family: 'Outfit', sans-serif; color: #9a8878; }

@media (max-width: 1024px) {
  .tp-main, .tp-hero { padding-left: 24px; padding-right: 24px; }
  .tp-grid { grid-template-columns: repeat(2, 1fr); }
  .tp-filter { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 760px) {
  .tp-grid, .tp-filter { grid-template-columns: 1fr; }
}
`;

export default function ToursPage({ setPage, user, onLogout, onBookTour }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [budget, setBudget] = useState("Any");
  const [duration, setDuration] = useState("Any");

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  const filteredTours = useMemo(() => {
    return TOURS.filter((t) => {
      const matchesQuery =
        !query ||
        t.title.toLowerCase().includes(query.toLowerCase()) ||
        t.location.toLowerCase().includes(query.toLowerCase());
      const matchesCat = cat === "All" || t.category === cat;
      const matchesBudget =
        budget === "Any" ||
        (budget === "<1500" && t.price < 1500) ||
        (budget === "1500-2500" && t.price >= 1500 && t.price <= 2500) ||
        (budget === ">2500" && t.price > 2500);
      const matchesDuration =
        duration === "Any" ||
        (duration === "1-7" && Number.parseInt(t.duration, 10) <= 7) ||
        (duration === "8-10" && Number.parseInt(t.duration, 10) >= 8 && Number.parseInt(t.duration, 10) <= 10) ||
        (duration === "11+" && Number.parseInt(t.duration, 10) >= 11);
      return matchesQuery && matchesCat && matchesBudget && matchesDuration;
    });
  }, [query, cat, budget, duration]);

  return (
    <div className="tp-wrap">
      <div className="tp-hero">
        <div className="tp-nav">
          <div className="tp-logo" onClick={() => setPage("home")}>
            Wander<span>Lux</span>
          </div>
          <div className="tp-actions">
            <button className="tp-btn tp-btn-out" onClick={() => setPage("home")}>
              Home
            </button>
            {user ? (
              <>
                <button className="tp-btn tp-btn-out" onClick={() => setPage("bookings")}>
                  My Bookings
                </button>
                <button className="tp-btn tp-btn-fill" onClick={onLogout}>
                  Logout
                </button>
              </>
            ) : (
              <button className="tp-btn tp-btn-fill" onClick={() => setPage("login")}>
                Sign In
              </button>
            )}
          </div>
        </div>
        <h1 className="tp-title">Curated Luxury Tours</h1>
        <p className="tp-sub">
          Handpicked adventures inspired by premium travel templates with elevated aesthetics, clear hierarchy, and
          conversion-focused booking flow.
        </p>
      </div>

      <main className="tp-main">
        <section className="tp-filter">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search destination or tour" />
          <select value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="All">All Categories</option>
            <option value="Adventure">Adventure</option>
            <option value="Cultural">Cultural</option>
            <option value="Beach">Beach</option>
          </select>
          <select value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="Any">Any Budget</option>
            <option value="<1500">Under $1500</option>
            <option value="1500-2500">$1500 - $2500</option>
            <option value=">2500">Over $2500</option>
          </select>
          <select value={duration} onChange={(e) => setDuration(e.target.value)}>
            <option value="Any">Any Duration</option>
            <option value="1-7">1-7 Days</option>
            <option value="8-10">8-10 Days</option>
            <option value="11+">11+ Days</option>
          </select>
        </section>

        <section className="tp-grid">
          {filteredTours.map((tour) => (
            <article key={tour.id} className="tp-card">
              <div className="tp-cover" style={{ background: `linear-gradient(130deg, ${tour.color1}, ${tour.color2})` }}>
                {tour.emoji}
                <div className="tp-badge">{tour.category}</div>
              </div>
              <div className="tp-body">
                <div className="tp-loc">{tour.location}</div>
                <h3 className="tp-name">{tour.title}</h3>
                <div className="tp-meta">
                  <span>📅 {tour.duration}</span>
                  <span>👥 Max {tour.group}</span>
                  <span>⭐ {tour.rating}</span>
                </div>
                <div className="tp-bottom">
                  <div className="tp-price">
                    ${tour.price.toLocaleString()} <span>/ person</span>
                  </div>
                  <button className="tp-btn tp-btn-fill" onClick={() => onBookTour?.(tour)}>
                    View & Book
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
