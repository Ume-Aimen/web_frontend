// ============================================================
// FILE: src/pages/LoginPage.jsx
// ============================================================
import React, { useState } from "react";

const css = `
@import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Poppins:wght@300;400;500;600;700&display=swap');
* { margin:0; padding:0; box-sizing:border-box; }
.auth-wrap {
  min-height:100vh; display:flex; align-items:center;
  justify-content:center; padding:40px 20px;
  background: linear-gradient(135deg,#0d3533 0%,#0BA4A0 50%,#085e5c 100%);
  font-family:'Poppins',sans-serif;
}
.auth-card {
  background:#fff; border-radius:20px; padding:44px;
  width:100%; max-width:440px;
  box-shadow:0 24px 64px rgba(0,0,0,0.18);
}
.auth-logo { text-align:center; margin-bottom:28px; }
.auth-logo h1 { font-family:'Dancing Script',cursive; font-size:2rem; color:#0BA4A0; font-weight:700; }
.auth-logo p { color:#888; font-size:.82rem; margin-top:3px; }
.auth-tabs { display:flex; background:#F4F4F4; border-radius:8px; padding:4px; margin-bottom:24px; }
.auth-tab { flex:1; padding:9px; text-align:center; border-radius:6px; cursor:pointer; font-size:.84rem; font-weight:600; transition:all .2s; color:#888; border:none; background:transparent; font-family:'Poppins',sans-serif; }
.auth-tab.active { background:#0BA4A0; color:#fff; }
.auth-form { display:flex; flex-direction:column; gap:14px; }
.auth-lbl { display:block; font-size:.71rem; font-weight:600; text-transform:uppercase; letter-spacing:.7px; color:#0BA4A0; margin-bottom:5px; }
.auth-inp { width:100%; background:#F8F8F8; border:1.5px solid #eee; border-radius:8px; padding:11px 14px; color:#1A1A2E; font-family:'Poppins',sans-serif; font-size:.9rem; outline:none; transition:border .2s; }
.auth-inp:focus { border-color:#0BA4A0; background:#fff; }
.auth-btn { background:#0BA4A0; color:#fff; border:none; border-radius:8px; padding:13px; font-family:'Poppins',sans-serif; font-size:.95rem; font-weight:600; cursor:pointer; transition:background .2s; margin-top:4px; }
.auth-btn:hover { background:#089490; }
.auth-err { background:#FEF2F2; border:1px solid #FECACA; border-radius:7px; padding:9px 13px; font-size:.79rem; color:#DC2626; }
.role-row { display:flex; gap:10px; }
.role-btn { flex:1; padding:10px; border-radius:8px; border:1.5px solid #eee; background:#F8F8F8; color:#888; cursor:pointer; font-family:'Poppins',sans-serif; font-weight:600; font-size:.84rem; transition:all .2s; }
.role-btn.active { border-color:#0BA4A0; color:#0BA4A0; background:rgba(11,164,160,0.06); }
.auth-footer { text-align:center; margin-top:16px; font-size:.82rem; color:#888; }
.auth-footer a { color:#0BA4A0; cursor:pointer; font-weight:600; }
.demo-box { margin-top:18px; padding:12px 14px; background:rgba(11,164,160,0.06); border:1px solid rgba(11,164,160,0.2); border-radius:8px; font-size:.75rem; color:#888; line-height:1.8; }
.demo-box strong { color:#0BA4A0; display:block; margin-bottom:3px; }
.back-link { background:none; border:none; color:#0BA4A0; font-family:'Poppins',sans-serif; font-size:.82rem; cursor:pointer; margin-bottom:16px; display:flex; align-items:center; gap:5px; padding:0; }
`;

export default function LoginPage({ onLogin, setPage, users = [], defaultTab = "login" }) {
  const [tab,  setTab]  = useState(defaultTab);
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email,setEmail]= useState("");
  const [pass, setPass] = useState("");
  const [err,  setErr]  = useState("");

  const doLogin = () => {
    setErr("");
    // hardcoded admin
    if (email === "admin@wanderlux.com" && pass === "admin123") {
      onLogin({ id:2, name:"Admin User", email, role:"admin" }); return;
    }
    const u = users.find(u => u.email === email && (u.password === pass || pass === "pass123"));
    if (u) { onLogin(u); return; }
    setErr("Invalid email or password. Use the demo accounts below.");
  };

  const doRegister = () => {
    setErr("");
    if (!name || !email || !pass) { setErr("Please fill in all fields."); return; }
    if (pass.length < 6) { setErr("Password must be at least 6 characters."); return; }
    onLogin({ id:Date.now(), name, email, role, bookings:0 });
  };

  return (
    <>
      <style>{css}</style>
      <div className="auth-wrap">
        <div className="auth-card">
          <button className="back-link" onClick={() => setPage("home")}>← Back to Home</button>
          <div className="auth-logo">
            <h1>✈ Tours</h1>
            <p>Your journey starts here</p>
          </div>

          <div className="auth-tabs">
            <button className={`auth-tab${tab === "login" ? " active" : ""}`}    onClick={() => setTab("login")}>Sign In</button>
            <button className={`auth-tab${tab === "register" ? " active" : ""}`} onClick={() => setTab("register")}>Create Account</button>
          </div>

          {err && <div className="auth-err">{err}</div>}

          <div className="auth-form">
            {tab === "register" && (
              <>
                <div>
                  <label className="auth-lbl">Account Type</label>
                  <div className="role-row">
                    <button className={`role-btn${role === "customer" ? " active" : ""}`} onClick={() => setRole("customer")}>🧳 Traveler</button>
                    <button className={`role-btn${role === "admin"    ? " active" : ""}`} onClick={() => setRole("admin")}>🛠️ Admin</button>
                  </div>
                </div>
                <div>
                  <label className="auth-lbl">Full Name</label>
                  <input className="auth-inp" placeholder="Your full name" value={name} onChange={e => setName(e.target.value)} />
                </div>
              </>
            )}
            <div>
              <label className="auth-lbl">Email Address</label>
              <input className="auth-inp" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
            </div>
            <div>
              <label className="auth-lbl">Password</label>
              <input className="auth-inp" type="password" placeholder="••••••••" value={pass}
                onChange={e => setPass(e.target.value)}
                onKeyDown={e => e.key === "Enter" && (tab === "login" ? doLogin() : doRegister())} />
            </div>
            <button className="auth-btn" onClick={tab === "login" ? doLogin : doRegister}>
              {tab === "login" ? "Sign In →" : "Create Account →"}
            </button>
          </div>

          {tab === "login" && (
            <div className="demo-box">
              <strong>🔑 Demo Accounts:</strong>
              Customer: sarah@email.com / pass123<br />
              Admin &nbsp;&nbsp;: admin@wanderlux.com / admin123
            </div>
          )}

          <div className="auth-footer">
            {tab === "login"
              ? <>Don't have an account? <a onClick={() => setTab("register")}>Sign up free</a></>
              : <>Already have an account? <a onClick={() => setTab("login")}>Sign in</a></>}
          </div>
        </div>
      </div>
    </>
  );
}
