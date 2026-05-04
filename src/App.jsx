// ============================================================
// FILE: src/App.jsx
// All pages connected — every button works
// ============================================================

import React, { useState } from "react";

// Pages
import HomePage        from "./pages/HomePage";
import ToursPage       from "./pages/ToursPage";
import LoginPage       from "./pages/LoginPage";
import BookingsPage    from "./pages/BookingsPage";
import TourDetailPage  from "./pages/TourDetailPage";

// Admin
import AdminDashboard  from "./pages/AdminDashboard";

// Data
import { TOURS, USERS, BOOKINGS } from "./data/mockData";

// ── Toast notification ────────────────────────────────────────────────────────
function Toast({ msg, onDone }) {
  React.useEffect(() => {
    const t = setTimeout(onDone, 3000);
    return () => clearTimeout(t);
  }, []);
  return (
    <div style={{
      position: "fixed", bottom: 28, right: 28, zIndex: 9999,
      background: "#fff", border: "1.5px solid #0BA4A0",
      borderRadius: 12, padding: "14px 22px",
      boxShadow: "0 8px 32px rgba(0,0,0,0.13)",
      display: "flex", alignItems: "center", gap: 10,
      fontFamily: "Poppins, sans-serif", fontSize: ".9rem",
      animation: "toastIn .3s ease",
    }}>
      <span>✅</span> {msg}
      <style>{`@keyframes toastIn{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}`}</style>
    </div>
  );
}

// ── Scroll to top on page change ─────────────────────────────────────────────
function useScrollTop(page) {
  React.useEffect(() => { window.scrollTo(0, 0); }, [page]);
}

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page,     setPage]     = useState("home");
  const [user,     setUser]     = useState(null);
  const [tours,    setTours]    = useState(TOURS);
  const [bookings, setBookings] = useState(BOOKINGS);
  const [users,    setUsers]    = useState(USERS);
  const [selTour,  setSelTour]  = useState(null);   // tour open in detail modal
  const [toast,    setToast]    = useState(null);

  useScrollTop(page);

  // ── helpers ──────────────────────────────────────────────────────────────
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const navigate = (target) => setPage(target);

  // ── auth ─────────────────────────────────────────────────────────────────
  const handleLogin = (u) => {
    setUser(u);
    // add new user to users list if they registered
    if (!users.find(x => x.email === u.email)) {
      setUsers(prev => [...prev, { ...u, joinDate: new Date().toISOString().split("T")[0], bookings: 0 }]);
    }
    if (u.role === "admin") {
      setPage("admin");
    } else {
      setPage("home");
      showToast(`Welcome back, ${u.name.split(" ")[0]}! 👋`);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setPage("home");
    showToast("You've been logged out.");
  };

  // ── tour detail / booking ─────────────────────────────────────────────────
  const openTour = (tour) => {
    if (!user) {
      setPage("login");
      return;
    }
    setSelTour(tour);
  };

  const closeTour = () => setSelTour(null);

  const handleBook = (tour, date, guests, total) => {
    const newBooking = {
      id:       Date.now(),
      tourId:   tour.id,
      userId:   user.id,
      userName: user.name,
      date,
      guests,
      total,
      status:   "Confirmed",
      bookedOn: new Date().toISOString().split("T")[0],
    };
    setBookings(prev => [...prev, newBooking]);
    setSelTour(null);
    showToast(`🎉 Booking confirmed for ${tour.title}!`);
    setPage("bookings");
  };

  // ── render ────────────────────────────────────────────────────────────────
  // Admin gets its own full-screen layout (no shared navbar)
  if (page === "admin") {
    if (!user || user.role !== "admin") {
      setPage("login");
      return null;
    }
    return (
      <>
        <AdminDashboard
          tours={tours}
          setTours={setTours}
          bookings={bookings}
          setBookings={setBookings}
          users={users}
          onLogout={handleLogout}
        />
        {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
      </>
    );
  }

  return (
    <>
      {/* ── PAGE ROUTER ── */}
      {page === "home" && (
        <HomePage
          setPage={navigate}
          user={user}
          onLogout={handleLogout}
          onOpenTour={openTour}
        />
      )}

      {page === "tours" && (
        <ToursPage
          setPage={navigate}
          user={user}
          onLogout={handleLogout}
          onBookTour={openTour}
        />
      )}

      {page === "login" && (
        <LoginPage
          setPage={navigate}
          onLogin={handleLogin}
          users={users}
        />
      )}

      {page === "register" && (
        <LoginPage
          setPage={navigate}
          onLogin={handleLogin}
          users={users}
          defaultTab="register"
        />
      )}

      {page === "bookings" && user && (
        <BookingsPage
          bookings={bookings}
          user={user}
          setPage={navigate}
          onLogout={handleLogout}
        />
      )}

      {/* Redirect to login if bookings accessed without user */}
      {page === "bookings" && !user && (
        <LoginPage setPage={navigate} onLogin={handleLogin} users={users} />
      )}

      {/* ── TOUR DETAIL MODAL (sits on top of any page) ── */}
      {selTour && (
        <TourDetailPage
          tour={selTour}
          onClose={closeTour}
          onBook={handleBook}
          user={user}
          setPage={navigate}
        />
      )}

      {/* ── TOAST ── */}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}
    </>
  );
}
