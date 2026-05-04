// ============================================================
// FILE: src/pages/admin/AdminDashboard.jsx
// ============================================================
import React, { useState } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap');
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:'Poppins',sans-serif; }
.adm { display:flex; min-height:100vh; background:#0F1419; color:#F0EDE8; font-family:'Poppins',sans-serif; }

/* SIDEBAR */
.sb { width:240px; min-height:100vh; background:#161C26; border-right:1px solid rgba(255,255,255,0.06); display:flex; flex-direction:column; position:fixed; top:0; left:0; z-index:50; }
.sb-logo { padding:24px 20px; border-bottom:1px solid rgba(255,255,255,0.06); }
.sb-logo h2 { font-size:1.2rem; font-weight:700; color:#0BA4A0; }
.sb-logo p { font-size:.7rem; color:#4A6A6A; margin-top:2px; }
.sb-nav { flex:1; padding:16px 10px; }
.sb-label { font-size:.62rem; color:#4A6A6A; text-transform:uppercase; letter-spacing:1.5px; padding:6px 10px; margin-top:10px; }
.sb-btn { display:flex; align-items:center; gap:10px; padding:10px 12px; border-radius:8px; cursor:pointer; transition:all .2s; color:#6A8A8A; font-size:.85rem; font-weight:500; margin-bottom:2px; border:none; background:none; width:100%; text-align:left; font-family:'Poppins',sans-serif; }
.sb-btn:hover { background:rgba(11,164,160,0.07); color:#C0D0D0; }
.sb-btn.active { background:rgba(11,164,160,0.12); color:#0BA4A0; }
.sb-icon { font-size:1rem; width:18px; text-align:center; }
.sb-footer { padding:16px 20px; border-top:1px solid rgba(255,255,255,0.06); }
.sb-logout { width:100%; padding:9px; border-radius:8px; border:1.5px solid rgba(255,255,255,0.1); background:none; color:#6A8A8A; font-family:'Poppins',sans-serif; font-size:.82rem; cursor:pointer; transition:all .2s; }
.sb-logout:hover { border-color:#0BA4A0; color:#0BA4A0; }

/* MAIN */
.adm-main { margin-left:240px; flex:1; padding:32px 36px; min-height:100vh; }
.adm-hdr { display:flex; align-items:flex-start; justify-content:space-between; margin-bottom:28px; flex-wrap:wrap; gap:12px; }
.adm-hdr h1 { font-size:1.7rem; font-weight:700; margin-bottom:3px; }
.adm-hdr p { color:#6A8A8A; font-size:.85rem; }

/* STATS */
.stats { display:grid; grid-template-columns:repeat(auto-fill,minmax(190px,1fr)); gap:16px; margin-bottom:28px; }
.stat-c { background:#1C2433; border:1px solid rgba(255,255,255,0.06); border-radius:14px; padding:20px; position:relative; overflow:hidden; }
.stat-ico { position:absolute; top:16px; right:16px; font-size:1.6rem; opacity:.18; }
.stat-lbl { font-size:.7rem; color:#6A8A8A; text-transform:uppercase; letter-spacing:.8px; margin-bottom:6px; }
.stat-num { font-size:1.75rem; font-weight:700; color:#0BA4A0; line-height:1; }
.stat-sub { font-size:.72rem; color:#3A9A60; margin-top:6px; }

/* TABLE */
.tbl-wrap { background:#1C2433; border:1px solid rgba(255,255,255,0.06); border-radius:14px; overflow:hidden; margin-bottom:24px; }
.tbl-hdr { padding:16px 22px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid rgba(255,255,255,0.06); }
.tbl-hdr h3 { font-size:.92rem; font-weight:600; }
.tbl { width:100%; border-collapse:collapse; }
.tbl th { background:rgba(255,255,255,0.03); padding:10px 16px; text-align:left; font-size:.68rem; color:#6A8A8A; text-transform:uppercase; letter-spacing:.7px; font-weight:600; border-bottom:1px solid rgba(255,255,255,0.06); }
.tbl td { padding:12px 16px; font-size:.83rem; border-bottom:1px solid rgba(255,255,255,0.03); vertical-align:middle; }
.tbl tr:last-child td { border-bottom:none; }
.tbl tr:hover td { background:rgba(255,255,255,0.015); }

/* BADGES */
.bdg { padding:3px 10px; border-radius:100px; font-size:.67rem; font-weight:700; letter-spacing:.3px; }
.bdg-green  { background:rgba(58,154,96,0.15);  color:#3A9A60; }
.bdg-red    { background:rgba(196,91,58,0.15);  color:#C45B3A; }
.bdg-yellow { background:rgba(11,164,160,0.15); color:#0BA4A0; }

/* BUTTONS */
.ab { padding:8px 20px; border-radius:8px; font-family:'Poppins',sans-serif; font-weight:600; font-size:.82rem; cursor:pointer; transition:all .2s; border:none; }
.ab-teal  { background:#0BA4A0; color:#fff; }
.ab-teal:hover { background:#089490; }
.ab-out   { background:none; border:1.5px solid rgba(255,255,255,0.12); color:#C0D0D0; }
.ab-out:hover { border-color:#0BA4A0; color:#0BA4A0; }
.ab-del   { background:none; border:1.5px solid rgba(196,91,58,0.35); color:#C45B3A; }
.ab-del:hover { background:rgba(196,91,58,0.08); }
.ab-sm { padding:5px 12px; font-size:.75rem; }

/* FORM MODAL */
.fm-ov { position:fixed; inset:0; background:rgba(0,0,0,0.75); z-index:200; display:flex; align-items:center; justify-content:center; padding:20px; backdrop-filter:blur(4px); }
.fm-box { background:#1C2433; border:1px solid rgba(255,255,255,0.08); border-radius:18px; padding:32px; width:100%; max-width:540px; max-height:90vh; overflow-y:auto; }
.fm-box h2 { font-size:1.3rem; font-weight:700; margin-bottom:24px; }
.fm-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; }
.fm-full { grid-column:1/-1; }
.fm-lbl { display:block; font-size:.68rem; font-weight:600; text-transform:uppercase; letter-spacing:.7px; color:#0BA4A0; margin-bottom:5px; }
.fm-inp { width:100%; background:rgba(255,255,255,0.04); border:1px solid rgba(255,255,255,0.08); border-radius:7px; padding:10px 12px; color:#F0EDE8; font-family:'Poppins',sans-serif; font-size:.87rem; outline:none; transition:border .2s; }
.fm-inp:focus { border-color:#0BA4A0; }
textarea.fm-inp { resize:vertical; min-height:78px; }
.fm-actions { display:flex; gap:10px; margin-top:20px; justify-content:flex-end; }

/* DEL CONFIRM */
.del-box { background:#1C2433; border:1px solid rgba(196,91,58,0.3); border-radius:18px; padding:32px; max-width:380px; width:100%; text-align:center; }
.del-box h3 { font-size:1.1rem; margin-bottom:8px; }
.del-box p { color:#6A8A8A; font-size:.87rem; margin-bottom:24px; }

/* TOAST */
.adm-toast { position:fixed; bottom:24px; right:24px; background:#1C2433; border:1px solid #0BA4A0; border-radius:10px; padding:12px 20px; z-index:999; font-size:.87rem; display:flex; align-items:center; gap:10px; box-shadow:0 8px 28px rgba(0,0,0,0.4); animation:tin .3s ease; }
@keyframes tin { from{transform:translateY(16px);opacity:0} to{transform:translateY(0);opacity:1} }

@media(max-width:880px){
  .sb { display:none; }
  .adm-main { margin-left:0; padding:20px; }
  .fm-grid { grid-template-columns:1fr; }
}
`;

const EMPTY = { title:"", location:"", duration:"", group:"", price:"", category:"Adventure", status:"Active", dates:"", description:"" };

export default function AdminDashboard({ tours, setTours, bookings, setBookings, users, onLogout }) {
  const [view,     setView]     = useState("dashboard");
  const [showForm, setShowForm] = useState(false);
  const [editTour, setEditTour] = useState(null);
  const [form,     setForm]     = useState(EMPTY);
  const [delId,    setDelId]    = useState(null);
  const [toast,    setToast]    = useState(null);

  const pop = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2800); };

  const openAdd  = () => { setForm(EMPTY); setEditTour(null); setShowForm(true); };
  const openEdit = (t)  => {
    setForm({ ...t, dates: t.dates?.join(", ") || "", highlights: undefined });
    setEditTour(t); setShowForm(true);
  };

  const save = () => {
    const t = {
      ...form,
      id:     editTour ? editTour.id : Date.now(),
      price:  Number(form.price),
      rating: editTour ? editTour.rating  : 4.5,
      reviews:editTour ? editTour.reviews : 0,
      dates:  form.dates ? form.dates.split(",").map(d => d.trim()) : [],
      highlights: editTour ? editTour.highlights : [{ icon:"📍", text:"Exciting destination" }],
      color1: editTour ? editTour.color1 : "#0BA4A0",
      color2: editTour ? editTour.color2 : "#089490",
      emoji:  editTour ? editTour.emoji  : "🌍",
    };
    if (editTour) { setTours(tours.map(x => x.id === t.id ? t : x)); pop("✅ Tour updated!"); }
    else          { setTours([...tours, t]); pop("✅ Tour added!"); }
    setShowForm(false);
  };

  const del = (id) => { setTours(tours.filter(t => t.id !== id)); pop("🗑 Tour deleted."); setDelId(null); };

  const revenue = bookings.reduce((a, b) => a + b.total, 0);

  const NAV = [
    { id:"dashboard", icon:"📊", label:"Dashboard" },
    { id:"tours",     icon:"🌍", label:"Manage Tours" },
    { id:"bookings",  icon:"📋", label:"Bookings" },
    { id:"users",     icon:"👥", label:"Users" },
  ];

  const F = (lbl, key, rest = {}) => (
    <div className={rest.full ? "fm-full" : ""} key={key}>
      <label className="fm-lbl">{lbl}</label>
      {rest.type === "select" ? (
        <select className="fm-inp" value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}>
          {rest.opts.map(o => <option key={o}>{o}</option>)}
        </select>
      ) : rest.type === "textarea" ? (
        <textarea className="fm-inp" placeholder={rest.ph || ""} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
      ) : (
        <input className="fm-inp" type={rest.itype || "text"} placeholder={rest.ph || ""} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} />
      )}
    </div>
  );

  return (
    <>
      <style>{css}</style>
      <div className="adm">

        {/* SIDEBAR */}
        <div className="sb">
          <div className="sb-logo"><h2>✈ Tours Admin</h2><p>Management Panel</p></div>
          <div className="sb-nav">
            <div className="sb-label">Menu</div>
            {NAV.map(n => (
              <button key={n.id} className={`sb-btn${view === n.id ? " active" : ""}`} onClick={() => setView(n.id)}>
                <span className="sb-icon">{n.icon}</span>{n.label}
              </button>
            ))}
          </div>
          <div className="sb-footer">
            <button className="sb-logout" onClick={onLogout}>← Logout</button>
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="adm-main">

          {/* ── DASHBOARD ── */}
          {view === "dashboard" && <>
            <div className="adm-hdr">
              <div><h1>Dashboard</h1><p>Welcome back, Admin!</p></div>
              <button className="ab ab-teal" onClick={() => { setView("tours"); openAdd(); }}>+ Add Tour</button>
            </div>
            <div className="stats">
              {[
                { lbl:"Total Tours",    num: tours.length,                   sub:"Active tours",    ico:"🌍" },
                { lbl:"Total Bookings", num: bookings.length,                sub:"All bookings",    ico:"📋" },
                { lbl:"Revenue",        num:`$${revenue.toLocaleString()}`,  sub:"Total earned",    ico:"💰" },
                { lbl:"Users",          num: users.length,                   sub:"Registered users",ico:"👥" },
              ].map(s => (
                <div key={s.lbl} className="stat-c">
                  <span className="stat-ico">{s.ico}</span>
                  <div className="stat-lbl">{s.lbl}</div>
                  <div className="stat-num">{s.num}</div>
                  <div className="stat-sub">{s.sub}</div>
                </div>
              ))}
            </div>
            <div className="tbl-wrap">
              <div className="tbl-hdr"><h3>Recent Bookings</h3></div>
              <table className="tbl">
                <thead><tr><th>Traveler</th><th>Tour</th><th>Date</th><th>Guests</th><th>Total</th><th>Status</th></tr></thead>
                <tbody>
                  {bookings.slice(0, 6).map(b => {
                    const t = tours.find(t => t.id === b.tourId);
                    return (
                      <tr key={b.id}>
                        <td>{b.userName}</td>
                        <td style={{ maxWidth:200 }}>{t?.title || "Unknown"}</td>
                        <td>{b.date}</td>
                        <td>{b.guests}</td>
                        <td style={{ color:"#0BA4A0", fontWeight:600 }}>${b.total.toLocaleString()}</td>
                        <td><span className={`bdg ${b.status === "Confirmed" ? "bdg-green" : "bdg-yellow"}`}>{b.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>}

          {/* ── MANAGE TOURS ── */}
          {view === "tours" && <>
            <div className="adm-hdr">
              <div><h1>Manage Tours</h1><p>{tours.length} total tours</p></div>
              <button className="ab ab-teal" onClick={openAdd}>+ Add New Tour</button>
            </div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Tour Name</th><th>Location</th><th>Duration</th><th>Price</th><th>Status</th><th>Rating</th><th>Actions</th></tr></thead>
                <tbody>
                  {tours.map(t => (
                    <tr key={t.id}>
                      <td>
                        <div style={{ fontWeight:600 }}>{t.title}</div>
                        <div style={{ fontSize:".72rem", color:"#6A8A8A" }}>{t.category}</div>
                      </td>
                      <td>{t.location}</td>
                      <td>{t.duration}</td>
                      <td style={{ color:"#0BA4A0", fontWeight:600 }}>${t.price?.toLocaleString()}</td>
                      <td><span className={`bdg ${t.status === "Active" ? "bdg-green" : "bdg-red"}`}>{t.status}</span></td>
                      <td>⭐ {t.rating}</td>
                      <td>
                        <div style={{ display:"flex", gap:6 }}>
                          <button className="ab ab-out ab-sm" onClick={() => openEdit(t)}>Edit</button>
                          <button className="ab ab-del ab-sm" onClick={() => setDelId(t.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>}

          {/* ── BOOKINGS ── */}
          {view === "bookings" && <>
            <div className="adm-hdr"><div><h1>All Bookings</h1><p>{bookings.length} total bookings</p></div></div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Traveler</th><th>Tour</th><th>Travel Date</th><th>Guests</th><th>Total</th><th>Status</th><th>Booked On</th></tr></thead>
                <tbody>
                  {bookings.map(b => {
                    const t = tours.find(t => t.id === b.tourId);
                    return (
                      <tr key={b.id}>
                        <td>{b.userName}</td>
                        <td style={{ maxWidth:200, fontWeight:500 }}>{t?.title || "Unknown"}</td>
                        <td>{b.date}</td>
                        <td>{b.guests}</td>
                        <td style={{ color:"#0BA4A0", fontWeight:600 }}>${b.total.toLocaleString()}</td>
                        <td><span className={`bdg ${b.status === "Confirmed" ? "bdg-green" : "bdg-yellow"}`}>{b.status}</span></td>
                        <td style={{ color:"#6A8A8A" }}>{b.bookedOn}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>}

          {/* ── USERS ── */}
          {view === "users" && <>
            <div className="adm-hdr"><div><h1>Users</h1><p>{users.length} registered users</p></div></div>
            <div className="tbl-wrap">
              <table className="tbl">
                <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th><th>Bookings</th></tr></thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u.id}>
                      <td style={{ fontWeight:600 }}>{u.name}</td>
                      <td style={{ color:"#6A8A8A" }}>{u.email}</td>
                      <td><span className={`bdg ${u.role === "admin" ? "bdg-red" : "bdg-green"}`}>{u.role}</span></td>
                      <td style={{ color:"#6A8A8A" }}>{u.joinDate || "—"}</td>
                      <td>{u.bookings || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>}

        </div>{/* end adm-main */}
      </div>{/* end adm */}

      {/* ── ADD / EDIT FORM MODAL ── */}
      {showForm && (
        <div className="fm-ov" onClick={() => setShowForm(false)}>
          <div className="fm-box" onClick={e => e.stopPropagation()}>
            <h2>{editTour ? "✏️ Edit Tour" : "➕ Add New Tour"}</h2>
            <div className="fm-grid">
              {F("Tour Title",  "title",    { full:true, ph:"e.g. Bali Sacred Temples Tour" })}
              {F("Location",   "location", { ph:"e.g. Bali, Indonesia" })}
              {F("Duration",   "duration", { ph:"e.g. 8 Days" })}
              {F("Price (USD)","price",    { itype:"number", ph:"1299" })}
              {F("Max Group",  "group",    { itype:"number", ph:"12" })}
              {F("Category",   "category", { type:"select", opts:["Adventure","Cultural","Beach","Safari","Wildlife"] })}
              {F("Status",     "status",   { type:"select", opts:["Active","Full","Draft"] })}
              {F("Available Dates (comma separated)", "dates", { full:true, ph:"2025-04-10, 2025-05-15" })}
              {F("Description","description",{ type:"textarea", full:true, ph:"Tour description..." })}
            </div>
            <div className="fm-actions">
              <button className="ab ab-out" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="ab ab-teal" onClick={save}>{editTour ? "Save Changes" : "Add Tour"}</button>
            </div>
          </div>
        </div>
      )}

      {/* ── DELETE CONFIRM ── */}
      {delId && (
        <div className="fm-ov" onClick={() => setDelId(null)}>
          <div className="del-box" onClick={e => e.stopPropagation()}>
            <div style={{ fontSize:"2.5rem", marginBottom:12 }}>⚠️</div>
            <h3>Delete this tour?</h3>
            <p>This cannot be undone. Existing bookings will remain in the system.</p>
            <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
              <button className="ab ab-out" onClick={() => setDelId(null)}>Cancel</button>
              <button className="ab ab-del" onClick={() => del(delId)}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && <div className="adm-toast">{toast}</div>}
    </>
  );
}
