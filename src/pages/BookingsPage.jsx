import React, { useEffect } from "react";
import { TOURS } from "../data/mockData";

export default function BookingsPage({ bookings = [], user, setPage, onLogout }) {
  const userBookings = bookings.filter((b) => b.userId === user?.id);
  const totalSpent = userBookings.reduce((sum, b) => sum + b.total, 0);

  useEffect(() => {
    const id = "bookings-page-fonts";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.textContent =
      "@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Outfit:wght@300;400;500;600&display=swap');";
    document.head.appendChild(style);
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#fdfaf6", padding: "30px 20px", fontFamily: "'Outfit', sans-serif" }}>
      <div style={{ maxWidth: 1020, margin: "0 auto" }}>
        <div
          style={{
            background: "linear-gradient(140deg, #1a2e1f 0%, #2c4a3e 45%, #3d2b1f 100%)",
            color: "#fff",
            borderRadius: 18,
            padding: 22,
            marginBottom: 18,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            flexWrap: "wrap",
          }}
        >
          <div>
            <h1 style={{ margin: "0 0 6px", fontSize: "2rem", fontFamily: "'Cormorant Garamond', serif" }}>My Bookings</h1>
            <p style={{ margin: 0, opacity: 0.76 }}>
              {userBookings.length} trip{userBookings.length === 1 ? "" : "s"} · ${totalSpent.toLocaleString()} total
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button
              onClick={() => setPage("tours")}
              style={{ border: "1px solid rgba(255,255,255,0.35)", background: "transparent", color: "#fff", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}
            >
              Browse Tours
            </button>
            <button
              onClick={onLogout}
              style={{ border: "none", background: "#c9974a", color: "#fff", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}
            >
              Logout
            </button>
          </div>
        </div>

        {userBookings.length === 0 ? (
          <div style={{ background: "#fff", borderRadius: 14, padding: 24, border: "1px solid rgba(139,110,82,0.15)" }}>
            <p style={{ marginTop: 0, color: "#5c4a3a" }}>No bookings yet. Start with a curated destination.</p>
            <button
              onClick={() => setPage("tours")}
              style={{ border: "none", background: "#3d2b1f", color: "#fff", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}
            >
              Book Your First Tour
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {userBookings.map((booking) => {
              const tour = TOURS.find((t) => t.id === booking.tourId);
              return (
                <article
                  key={booking.id}
                  style={{
                    background: "#fff",
                    borderRadius: 14,
                    padding: 16,
                    border: "1px solid rgba(139,110,82,0.15)",
                    display: "grid",
                    gridTemplateColumns: "1.2fr .9fr auto",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h3 style={{ margin: "0 0 6px", color: "#3d2b1f", fontSize: "1.3rem", fontFamily: "'Cormorant Garamond', serif" }}>{tour?.title ?? "Tour"}</h3>
                    <p style={{ margin: "0 0 4px", color: "#8b6e52", fontSize: ".85rem" }}>{tour?.location ?? "Unknown location"}</p>
                    <p style={{ margin: 0, color: "#5c4a3a", fontSize: ".87rem" }}>
                      Date: {booking.date} · Guests: {booking.guests}
                    </p>
                  </div>
                  <div>
                    <div style={{ color: "#8b6e52", fontSize: ".78rem", textTransform: "uppercase", letterSpacing: ".7px" }}>Status</div>
                    <div
                      style={{
                        marginTop: 6,
                        display: "inline-block",
                        borderRadius: 999,
                        padding: "4px 10px",
                        background: "rgba(58,154,96,.13)",
                        color: "#3a9a60",
                        fontSize: ".75rem",
                        fontWeight: 600,
                      }}
                    >
                      {booking.status}
                    </div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#8b6e52", fontSize: ".78rem" }}>Total</div>
                    <div style={{ color: "#3d2b1f", fontWeight: 700, fontSize: "1.3rem" }}>${booking.total.toLocaleString()}</div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
