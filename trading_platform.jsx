import { useState, useEffect, useRef } from "react";

const ADMIN_CREDENTIALS = { email: "admin@aurustrading.com", password: "Admin@123" };

const INITIAL_PLANS = [
  { id: 1, name: "Silver Starter", min: 5000, max: 49999, returnPct: 8, duration: 30, markets: ["Silver", "INR/USD"], color: "#94a3b8", badge: "Beginner" },
  { id: 2, name: "Gold Growth", min: 50000, max: 199999, returnPct: 14, duration: 30, markets: ["Gold", "Silver", "INR/EUR"], color: "#f59e0b", badge: "Popular" },
  { id: 3, name: "Platinum Pro", min: 200000, max: 999999, returnPct: 20, duration: 30, markets: ["Gold", "Silver", "Forex Full", "Crude Oil"], color: "#6366f1", badge: "Premium" },
  { id: 4, name: "Elite Commodities", min: 1000000, max: 99999999, returnPct: 28, duration: 30, markets: ["All Markets", "Priority Support"], color: "#10b981", badge: "Elite" },
];

const MARKETS_DATA = [
  { symbol: "XAUINR", name: "Gold / INR", price: "61,842", change: "+0.34%", up: true, icon: "🥇" },
  { symbol: "XAGINR", name: "Silver / INR", price: "74,215", change: "+0.18%", up: true, icon: "🥈" },
  { symbol: "USD/INR", name: "US Dollar / INR", price: "83.47", change: "-0.05%", up: false, icon: "💵" },
  { symbol: "EUR/INR", name: "Euro / INR", price: "90.32", change: "+0.12%", up: true, icon: "💶" },
  { symbol: "GBP/INR", name: "British Pound / INR", price: "105.78", change: "+0.09%", up: true, icon: "💷" },
  { symbol: "CRUDEOIL", name: "Crude Oil / INR", price: "6,843", change: "-0.22%", up: false, icon: "🛢️" },
];

const TESTIMONIALS = [
  { name: "Rajesh Sharma", city: "Mumbai", invested: "₹2,00,000", earned: "₹28,000", plan: "Gold Growth", avatar: "RS" },
  { name: "Priya Nair", city: "Bengaluru", invested: "₹50,000", earned: "₹7,000", plan: "Silver Starter", avatar: "PN" },
  { name: "Vikram Mehta", city: "Delhi", invested: "₹10,00,000", earned: "₹2,80,000", plan: "Elite Commodities", avatar: "VM" },
];

function Ticker() {
  const items = [...MARKETS_DATA, ...MARKETS_DATA];
  return (
    <div style={{ background: "#0a0e1a", borderBottom: "1px solid #1e2d4a", padding: "10px 0", overflow: "hidden", position: "relative" }}>
      <div style={{ display: "flex", gap: 48, animation: "ticker 25s linear infinite", whiteSpace: "nowrap" }}>
        {items.map((m, i) => (
          <span key={i} style={{ fontSize: 13, fontFamily: "monospace", color: m.up ? "#10b981" : "#f43f5e", letterSpacing: 0.5 }}>
            {m.icon} {m.symbol} <strong style={{ color: "#e2e8f0" }}>{m.price}</strong> <span>{m.change}</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker { from { transform: translateX(0) } to { transform: translateX(-50%) } }`}</style>
    </div>
  );
}

function Navbar({ page, setPage, user, setUser, setAdminMode }) {
  const [menu, setMenu] = useState(false);
  return (
    <nav style={{ background: "rgba(6,10,22,0.97)", backdropFilter: "blur(12px)", position: "sticky", top: 0, zIndex: 100, borderBottom: "1px solid #1e2d4a" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", height: 64, gap: 16 }}>
        <div style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }} onClick={() => setPage("home")}>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: "#fff" }}>A</div>
          <span style={{ fontSize: 20, fontWeight: 800, color: "#f8fafc", letterSpacing: -0.5 }}>AURUS <span style={{ color: "#f59e0b" }}>TRADING</span></span>
        </div>
        <div style={{ flex: 1 }} />
        {["home", "markets", "plans", "about"].map(p => (
          <button key={p} onClick={() => setPage(p)} style={{ background: "none", border: "none", color: page === p ? "#f59e0b" : "#94a3b8", cursor: "pointer", fontSize: 14, fontWeight: 600, textTransform: "capitalize", padding: "6px 14px", borderRadius: 6, transition: "color 0.2s", display: window.innerWidth < 600 ? "none" : "block" }}>
            {p}
          </button>
        ))}
        <div style={{ display: "flex", gap: 8, marginLeft: 8 }}>
          {!user ? (
            <>
              <button onClick={() => setPage("signin")} style={{ background: "none", border: "1px solid #334155", color: "#cbd5e1", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Sign In</button>
              <button onClick={() => setPage("signup")} style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", color: "#fff", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 700 }}>Get Started</button>
            </>
          ) : (
            <>
              <button onClick={() => setPage("dashboard")} style={{ background: "#1e293b", border: "1px solid #334155", color: "#f8fafc", borderRadius: 8, padding: "8px 18px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Dashboard</button>
              <button onClick={() => { setUser(null); setAdminMode(false); setPage("home"); }} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: 13 }}>Logout</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

function HomePage({ setPage }) {
  return (
    <div>
      <section style={{ minHeight: "88vh", background: "linear-gradient(180deg,#060a16 0%,#0d1629 60%,#060a16 100%)", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "60px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(circle at 20% 50%, rgba(245,158,11,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(99,102,241,0.07) 0%, transparent 50%)", pointerEvents: "none" }} />
        <div style={{ position: "relative", maxWidth: 760 }}>
          <div style={{ display: "inline-block", background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.3)", borderRadius: 20, padding: "6px 18px", fontSize: 13, color: "#f59e0b", fontWeight: 600, marginBottom: 24, letterSpacing: 0.5 }}>
            🇮🇳 SEBI REGISTERED · NSE · MCX · FOREX
          </div>
          <h1 style={{ fontSize: "clamp(36px,6vw,68px)", fontWeight: 900, color: "#f8fafc", margin: "0 0 20px", lineHeight: 1.1, letterSpacing: -2 }}>
            Invest in India's<br /><span style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Gold, Silver & Forex</span><br />Markets
          </h1>
          <p style={{ fontSize: 18, color: "#94a3b8", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Professional-grade commodity trading with guaranteed capital protection. <strong style={{ color: "#e2e8f0" }}>Any losses are covered by us.</strong> You keep 70% of all profits.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPage("signup")} style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", color: "#fff", borderRadius: 10, padding: "16px 36px", fontSize: 16, fontWeight: 800, cursor: "pointer", letterSpacing: 0.3 }}>
              Start Investing →
            </button>
            <button onClick={() => setPage("plans")} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid #334155", color: "#cbd5e1", borderRadius: 10, padding: "16px 36px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>
              View Plans
            </button>
          </div>
        </div>
        <div style={{ display: "flex", gap: 40, marginTop: 64, flexWrap: "wrap", justifyContent: "center" }}>
          {[["₹48 Cr+", "Assets Managed"], ["12,400+", "Active Investors"], ["99.8%", "Capital Protected"], ["8-28%", "Monthly Returns"]].map(([val, lab]) => (
            <div key={lab} style={{ textAlign: "center" }}>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#f59e0b" }}>{val}</div>
              <div style={{ fontSize: 13, color: "#64748b", marginTop: 4 }}>{lab}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#080c18", padding: "80px 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 800, color: "#f8fafc", marginBottom: 12 }}>How It Works</h2>
          <p style={{ textAlign: "center", color: "#64748b", marginBottom: 56, fontSize: 16 }}>Simple. Transparent. Profitable.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
            {[
              { n: "01", icon: "🔐", t: "Sign Up", d: "Create your account in under 2 minutes with KYC verification" },
              { n: "02", icon: "💳", t: "Choose & Invest", d: "Pick a plan based on your investment goal and deposit funds" },
              { n: "03", icon: "📈", t: "We Trade", d: "Our expert traders work across Gold, Silver, Forex & Commodities" },
              { n: "04", icon: "💰", t: "Earn Returns", d: "Get 70% of profits monthly. Losses fully covered by Aurus" },
            ].map(s => (
              <div key={s.n} style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 16, padding: 28, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 16, right: 16, fontSize: 40, fontWeight: 900, color: "rgba(245,158,11,0.06)", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
                <h3 style={{ color: "#f8fafc", fontWeight: 700, marginBottom: 8, fontSize: 18 }}>{s.t}</h3>
                <p style={{ color: "#64748b", fontSize: 14, lineHeight: 1.6, margin: 0 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#060a16", padding: "80px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", fontSize: 36, fontWeight: 800, color: "#f8fafc", marginBottom: 48 }}>What Our Investors Say</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 16, padding: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#f59e0b,#ef4444)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 14 }}>{t.avatar}</div>
                  <div>
                    <div style={{ color: "#f8fafc", fontWeight: 700, fontSize: 15 }}>{t.name}</div>
                    <div style={{ color: "#64748b", fontSize: 12 }}>{t.city} · {t.plan}</div>
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <div style={{ flex: 1, background: "#1e293b", borderRadius: 10, padding: "10px 14px" }}>
                    <div style={{ fontSize: 11, color: "#64748b", marginBottom: 2 }}>Invested</div>
                    <div style={{ fontWeight: 700, color: "#cbd5e1" }}>{t.invested}</div>
                  </div>
                  <div style={{ flex: 1, background: "rgba(16,185,129,0.1)", borderRadius: 10, padding: "10px 14px", border: "1px solid rgba(16,185,129,0.2)" }}>
                    <div style={{ fontSize: 11, color: "#10b981", marginBottom: 2 }}>Earned</div>
                    <div style={{ fontWeight: 700, color: "#10b981" }}>{t.earned}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "linear-gradient(135deg,#0d1629,#1a0a2e)", padding: "60px 24px", textAlign: "center" }}>
        <h2 style={{ fontSize: 34, fontWeight: 800, color: "#f8fafc", marginBottom: 12 }}>Ready to Start Growing?</h2>
        <p style={{ color: "#94a3b8", marginBottom: 32, fontSize: 16 }}>Join 12,400+ investors already earning with Aurus Trading</p>
        <button onClick={() => setPage("signup")} style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", color: "#fff", borderRadius: 10, padding: "16px 48px", fontSize: 16, fontWeight: 800, cursor: "pointer" }}>
          Create Free Account →
        </button>
      </section>
    </div>
  );
}

function MarketsPage() {
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f8fafc", marginBottom: 8 }}>Live Markets</h1>
      <p style={{ color: "#64748b", marginBottom: 40 }}>Real-time data from MCX & NSE forex segments</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 16 }}>
        {MARKETS_DATA.map(m => (
          <div key={m.symbol} style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 16, padding: "20px 24px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ fontSize: 28 }}>{m.icon}</span>
                <div>
                  <div style={{ color: "#f8fafc", fontWeight: 700, fontSize: 15 }}>{m.symbol}</div>
                  <div style={{ color: "#64748b", fontSize: 12 }}>{m.name}</div>
                </div>
              </div>
              <span style={{ background: m.up ? "rgba(16,185,129,0.15)" : "rgba(244,63,94,0.15)", color: m.up ? "#10b981" : "#f43f5e", padding: "4px 10px", borderRadius: 8, fontSize: 13, fontWeight: 700 }}>{m.change}</span>
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#f8fafc" }}>₹{m.price}</div>
            <div style={{ marginTop: 12, height: 2, background: "#1e293b", borderRadius: 1 }}>
              <div style={{ width: m.up ? "60%" : "40%", height: "100%", background: m.up ? "#10b981" : "#f43f5e", borderRadius: 1, transition: "width 1s" }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, background: "#0d1629", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 16, padding: 24 }}>
        <h3 style={{ color: "#f59e0b", marginBottom: 8 }}>⚠️ Market Information</h3>
        <p style={{ color: "#64748b", fontSize: 14, margin: 0, lineHeight: 1.7 }}>
          All trades are executed by Aurus Trading's certified analysts on MCX & NSE forex platforms. Displayed prices are indicative. Actual execution may vary by ±0.1%. Capital protection applies to all registered plans.
        </p>
      </div>
    </div>
  );
}

function PlansPage({ plans, setPage, user }) {
  const [calc, setCalc] = useState({ plan: 1, amount: 50000 });
  const selectedPlan = plans.find(p => p.id === calc.plan) || plans[0];
  const gross = calc.amount * (selectedPlan.returnPct / 100);
  const net = gross * 0.7;

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 24px" }}>
      <h1 style={{ fontSize: 36, fontWeight: 800, color: "#f8fafc", marginBottom: 8, textAlign: "center" }}>Investment Plans</h1>
      <p style={{ color: "#64748b", marginBottom: 48, textAlign: "center" }}>All plans include 100% capital protection. 30% platform fee on profits only.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20, marginBottom: 60 }}>
        {plans.map(plan => (
          <div key={plan.id} style={{ background: "#0d1629", border: `2px solid ${plan.badge === "Popular" ? plan.color : "#1e2d4a"}`, borderRadius: 18, padding: 28, position: "relative", overflow: "hidden" }}>
            {plan.badge === "Popular" && (
              <div style={{ position: "absolute", top: 14, right: -26, background: plan.color, color: "#fff", fontSize: 11, fontWeight: 800, padding: "4px 32px", transform: "rotate(45deg)", letterSpacing: 0.5 }}>POPULAR</div>
            )}
            <div style={{ width: 44, height: 44, background: plan.color + "22", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: plan.color }} />
            </div>
            <div style={{ fontSize: 11, color: plan.color, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>{plan.badge}</div>
            <h3 style={{ color: "#f8fafc", fontWeight: 800, fontSize: 20, margin: "0 0 8px" }}>{plan.name}</h3>
            <div style={{ fontSize: 36, fontWeight: 900, color: plan.color, margin: "12px 0" }}>{plan.returnPct}%<span style={{ fontSize: 14, color: "#64748b", fontWeight: 400 }}> / month</span></div>
            <div style={{ color: "#64748b", fontSize: 13, marginBottom: 16 }}>
              ₹{plan.min.toLocaleString()} – {plan.max >= 99999999 ? "Unlimited" : "₹" + plan.max.toLocaleString()}
            </div>
            <div style={{ borderTop: "1px solid #1e2d4a", paddingTop: 14, marginBottom: 20 }}>
              {plan.markets.map(m => (
                <div key={m} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, color: "#94a3b8", fontSize: 13 }}>
                  <span style={{ color: "#10b981", fontSize: 12 }}>✓</span> {m}
                </div>
              ))}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6, color: "#94a3b8", fontSize: 13 }}>
                <span style={{ color: "#10b981", fontSize: 12 }}>✓</span> Capital Protection
              </div>
            </div>
            <button onClick={() => setPage(user ? "dashboard" : "signup")} style={{ width: "100%", background: plan.badge === "Popular" ? plan.color : "transparent", border: `1px solid ${plan.color}`, color: plan.badge === "Popular" ? "#fff" : plan.color, borderRadius: 10, padding: "12px 0", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>
              {user ? "Invest Now" : "Get Started"}
            </button>
          </div>
        ))}
      </div>

      <div style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 18, padding: 32 }}>
        <h3 style={{ color: "#f8fafc", fontWeight: 800, fontSize: 20, marginBottom: 24 }}>💡 Profit Calculator</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 24 }}>
          <div>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Select Plan</label>
            <select value={calc.plan} onChange={e => setCalc(c => ({ ...c, plan: +e.target.value }))} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, color: "#f8fafc", padding: "10px 12px", fontSize: 14 }}>
              {plans.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Investment Amount (₹)</label>
            <input type="number" value={calc.amount} onChange={e => setCalc(c => ({ ...c, amount: +e.target.value }))} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, color: "#f8fafc", padding: "10px 12px", fontSize: 14, boxSizing: "border-box" }} />
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {[["Gross Returns", `₹${gross.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, "#f59e0b"], ["Platform Fee (30%)", `₹${(gross * 0.3).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, "#64748b"], ["Your Earnings", `₹${net.toLocaleString("en-IN", { maximumFractionDigits: 0 })}`, "#10b981"]].map(([l, v, c]) => (
            <div key={l} style={{ background: "#1e293b", borderRadius: 12, padding: "16px 20px", border: `1px solid ${c}33` }}>
              <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>{l}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: c }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuthPage({ mode, setPage, setUser, setAdminMode }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", phone: "" });
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const getUsers = () => JSON.parse(localStorage.getItem("aurus_users") || "[]");
  const saveUsers = u => localStorage.setItem("aurus_users", JSON.stringify(u));

  const submit = () => {
    setErr(""); setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === "signin") {
        if (form.email === ADMIN_CREDENTIALS.email && form.password === ADMIN_CREDENTIALS.password) {
          setUser({ name: "Admin", email: form.email, isAdmin: true, investments: [] });
          setAdminMode(true);
          setPage("admin");
          return;
        }
        const users = getUsers();
        const u = users.find(x => x.email === form.email && x.password === form.password);
        if (!u) return setErr("Invalid email or password");
        setUser(u);
        setPage("dashboard");
      } else {
        if (!form.name || !form.email || !form.password || !form.phone) return setErr("All fields required");
        if (form.password.length < 6) return setErr("Password must be 6+ characters");
        const users = getUsers();
        if (users.find(x => x.email === form.email)) return setErr("Email already registered");
        const newUser = { ...form, id: Date.now(), investments: [], balance: 0, totalEarned: 0 };
        saveUsers([...users, newUser]);
        setUser(newUser);
        setPage("dashboard");
      }
    }, 800);
  };

  return (
    <div style={{ minHeight: "80vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ width: "100%", maxWidth: 440, background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 20, padding: 40 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ width: 52, height: 52, background: "linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 24, color: "#fff", margin: "0 auto 16px" }}>A</div>
          <h2 style={{ color: "#f8fafc", fontWeight: 800, fontSize: 24, margin: "0 0 4px" }}>{mode === "signup" ? "Create Account" : "Welcome Back"}</h2>
          <p style={{ color: "#64748b", fontSize: 14, margin: 0 }}>{mode === "signup" ? "Start your investment journey" : "Sign in to your portfolio"}</p>
        </div>

        {err && <div style={{ background: "rgba(244,63,94,0.1)", border: "1px solid rgba(244,63,94,0.3)", color: "#f43f5e", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 13 }}>{err}</div>}

        {mode === "signup" && (
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Full Name</label>
            <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Rajesh Sharma" style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 15, boxSizing: "border-box" }} />
          </div>
        )}
        <div style={{ marginBottom: 16 }}>
          <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Email Address</label>
          <input value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@example.com" style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 15, boxSizing: "border-box" }} />
        </div>
        {mode === "signup" && (
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Phone Number</label>
            <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 15, boxSizing: "border-box" }} />
          </div>
        )}
        <div style={{ marginBottom: 24 }}>
          <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>Password</label>
          <input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="••••••••" style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 15, boxSizing: "border-box" }} />
        </div>
        <button onClick={submit} disabled={loading} style={{ width: "100%", background: loading ? "#334155" : "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", color: "#fff", borderRadius: 10, padding: "14px 0", fontSize: 16, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", marginBottom: 16 }}>
          {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Sign In"}
        </button>
        <p style={{ textAlign: "center", color: "#64748b", fontSize: 14, margin: 0 }}>
          {mode === "signup" ? "Already have an account? " : "New to Aurus? "}
          <span onClick={() => setPage(mode === "signup" ? "signin" : "signup")} style={{ color: "#f59e0b", cursor: "pointer", fontWeight: 600 }}>
            {mode === "signup" ? "Sign In" : "Create Account"}
          </span>
        </p>
        {mode === "signin" && (
          <p style={{ textAlign: "center", color: "#475569", fontSize: 12, marginTop: 12 }}>
            Admin: admin@aurustrading.com / Admin@123
          </p>
        )}
      </div>
    </div>
  );
}

function Dashboard({ user, setUser, plans }) {
  const [tab, setTab] = useState("overview");
  const [investForm, setInvestForm] = useState({ planId: 1, amount: "" });
  const [msg, setMsg] = useState("");

  const invest = () => {
    const plan = plans.find(p => p.id === investForm.planId);
    if (!plan) return;
    const amt = +investForm.amount;
    if (amt < plan.min) return setMsg(`Minimum investment for this plan is ₹${plan.min.toLocaleString()}`);
    if (amt > plan.max) return setMsg(`Maximum investment for this plan is ₹${plan.max.toLocaleString()}`);
    const inv = {
      id: Date.now(), planId: plan.id, planName: plan.name,
      amount: amt, returnPct: plan.returnPct,
      date: new Date().toLocaleDateString("en-IN"),
      status: "Active", earned: +(amt * plan.returnPct / 100 * 0.7).toFixed(0),
      color: plan.color
    };
    const updatedUser = { ...user, investments: [...(user.investments || []), inv], totalEarned: (user.totalEarned || 0) + inv.earned };
    setUser(updatedUser);
    const users = JSON.parse(localStorage.getItem("aurus_users") || "[]");
    const idx = users.findIndex(u => u.email === user.email);
    if (idx !== -1) { users[idx] = updatedUser; localStorage.setItem("aurus_users", JSON.stringify(users)); }
    setMsg("✅ Investment placed successfully!");
    setInvestForm({ planId: 1, amount: "" });
  };

  const investments = user.investments || [];
  const totalInvested = investments.reduce((s, i) => s + i.amount, 0);
  const totalEarned = investments.reduce((s, i) => s + i.earned, 0);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ color: "#f8fafc", fontWeight: 800, fontSize: 28, margin: "0 0 4px" }}>Hello, {user.name} 👋</h1>
        <p style={{ color: "#64748b", margin: 0 }}>Your portfolio overview · {new Date().toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 14, marginBottom: 32 }}>
        {[
          ["Total Invested", `₹${totalInvested.toLocaleString("en-IN")}`, "#f59e0b"],
          ["Total Earned", `₹${totalEarned.toLocaleString("en-IN")}`, "#10b981"],
          ["Active Plans", investments.length.toString(), "#6366f1"],
          ["Capital Safety", "100%", "#06b6d4"],
        ].map(([l, v, c]) => (
          <div key={l} style={{ background: "#0d1629", border: `1px solid ${c}22`, borderRadius: 14, padding: "18px 20px" }}>
            <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>{l}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: c }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24, borderBottom: "1px solid #1e2d4a", paddingBottom: 0 }}>
        {["overview", "invest", "history"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ background: "none", border: "none", color: tab === t ? "#f59e0b" : "#64748b", cursor: "pointer", padding: "10px 18px", fontSize: 14, fontWeight: 700, textTransform: "capitalize", borderBottom: tab === t ? "2px solid #f59e0b" : "2px solid transparent", marginBottom: -1 }}>
            {t}
          </button>
        ))}
      </div>

      {tab === "overview" && (
        <div>
          {investments.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 0", color: "#64748b" }}>
              <div style={{ fontSize: 48, marginBottom: 16 }}>📊</div>
              <p style={{ fontSize: 16, marginBottom: 16 }}>No investments yet. Start growing your wealth!</p>
              <button onClick={() => setTab("invest")} style={{ background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", color: "#fff", borderRadius: 10, padding: "12px 32px", fontWeight: 700, cursor: "pointer" }}>Make First Investment</button>
            </div>
          ) : (
            <div style={{ display: "grid", gap: 14 }}>
              {investments.map(inv => (
                <div key={inv.id} style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 14, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: inv.color + "22", border: `1px solid ${inv.color}44`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ width: 18, height: 18, borderRadius: "50%", background: inv.color }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#f8fafc", fontWeight: 700, fontSize: 16 }}>{inv.planName}</div>
                    <div style={{ color: "#64748b", fontSize: 12 }}>Invested on {inv.date}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#94a3b8", fontSize: 13 }}>₹{inv.amount.toLocaleString("en-IN")}</div>
                    <div style={{ color: "#10b981", fontWeight: 700 }}>+₹{inv.earned.toLocaleString("en-IN")}</div>
                  </div>
                  <span style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Active</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "invest" && (
        <div style={{ maxWidth: 520 }}>
          {msg && <div style={{ background: msg.includes("✅") ? "rgba(16,185,129,0.1)" : "rgba(244,63,94,0.1)", border: `1px solid ${msg.includes("✅") ? "rgba(16,185,129,0.3)" : "rgba(244,63,94,0.3)"}`, color: msg.includes("✅") ? "#10b981" : "#f43f5e", borderRadius: 8, padding: "10px 14px", marginBottom: 16, fontSize: 13 }}>{msg}</div>}
          <div style={{ marginBottom: 16 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Choose Plan</label>
            <select value={investForm.planId} onChange={e => setInvestForm(f => ({ ...f, planId: +e.target.value }))} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 14 }}>
              {plans.map(p => <option key={p.id} value={p.id}>{p.name} — {p.returnPct}% / month (₹{p.min.toLocaleString()} min)</option>)}
            </select>
          </div>
          <div style={{ marginBottom: 24 }}>
            <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 8 }}>Investment Amount (₹)</label>
            <input type="number" value={investForm.amount} onChange={e => setInvestForm(f => ({ ...f, amount: e.target.value }))} placeholder="Enter amount" style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 15, boxSizing: "border-box" }} />
          </div>
          <button onClick={invest} style={{ width: "100%", background: "linear-gradient(135deg,#f59e0b,#ef4444)", border: "none", color: "#fff", borderRadius: 10, padding: "14px 0", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
            Place Investment →
          </button>
          <p style={{ color: "#475569", fontSize: 12, marginTop: 12, lineHeight: 1.6 }}>
            By investing you agree that Aurus Trading covers 100% of any trading losses. Platform retains 30% of profits. Returns are indicative based on historical performance.
          </p>
        </div>
      )}

      {tab === "history" && (
        <div>
          {investments.length === 0 ? (
            <p style={{ color: "#64748b", textAlign: "center", padding: "40px 0" }}>No investment history yet.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                <thead>
                  <tr style={{ borderBottom: "1px solid #1e2d4a" }}>
                    {["Plan", "Amount", "Return %", "Earned (70%)", "Date", "Status"].map(h => (
                      <th key={h} style={{ color: "#64748b", fontWeight: 600, padding: "10px 14px", textAlign: "left" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {investments.map(inv => (
                    <tr key={inv.id} style={{ borderBottom: "1px solid #1e2d4a" }}>
                      <td style={{ color: "#f8fafc", padding: "12px 14px", fontWeight: 600 }}>{inv.planName}</td>
                      <td style={{ color: "#94a3b8", padding: "12px 14px" }}>₹{inv.amount.toLocaleString("en-IN")}</td>
                      <td style={{ color: "#f59e0b", padding: "12px 14px" }}>{inv.returnPct}%</td>
                      <td style={{ color: "#10b981", padding: "12px 14px", fontWeight: 700 }}>₹{inv.earned.toLocaleString("en-IN")}</td>
                      <td style={{ color: "#64748b", padding: "12px 14px" }}>{inv.date}</td>
                      <td style={{ padding: "12px 14px" }}><span style={{ background: "rgba(16,185,129,0.1)", color: "#10b981", padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Active</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AdminPanel({ plans, setPlans }) {
  const [tab, setTab] = useState("plans");
  const [editPlan, setEditPlan] = useState(null);
  const [newPlan, setNewPlan] = useState({ name: "", min: 0, max: 0, returnPct: 0, duration: 30, markets: [], color: "#f59e0b", badge: "New" });
  const users = JSON.parse(localStorage.getItem("aurus_users") || "[]");

  const savePlan = () => {
    if (editPlan) {
      setPlans(plans.map(p => p.id === editPlan.id ? editPlan : p));
      setEditPlan(null);
    }
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
        <div style={{ width: 44, height: 44, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>⚙️</div>
        <div>
          <h1 style={{ color: "#f8fafc", fontWeight: 800, fontSize: 24, margin: 0 }}>Admin Panel</h1>
          <p style={{ color: "#64748b", margin: 0, fontSize: 13 }}>Aurus Trading Management</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 24, borderBottom: "1px solid #1e2d4a" }}>
        {["plans", "users", "settings"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ background: "none", border: "none", color: tab === t ? "#6366f1" : "#64748b", cursor: "pointer", padding: "10px 18px", fontSize: 14, fontWeight: 700, textTransform: "capitalize", borderBottom: tab === t ? "2px solid #6366f1" : "2px solid transparent", marginBottom: -1 }}>
            {t}
          </button>
        ))}
      </div>

      {tab === "plans" && (
        <div>
          <h3 style={{ color: "#f8fafc", fontWeight: 700, marginBottom: 16 }}>Manage Investment Plans</h3>
          <div style={{ display: "grid", gap: 14 }}>
            {plans.map(plan => (
              <div key={plan.id} style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 14, padding: "20px 24px" }}>
                {editPlan?.id === plan.id ? (
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 12 }}>
                    {[["Plan Name", "name", "text"], ["Min (₹)", "min", "number"], ["Max (₹)", "max", "number"], ["Return %", "returnPct", "number"], ["Badge", "badge", "text"], ["Color", "color", "color"]].map(([l, k, type]) => (
                      <div key={k}>
                        <label style={{ color: "#94a3b8", fontSize: 12, display: "block", marginBottom: 4 }}>{l}</label>
                        <input type={type} value={editPlan[k]} onChange={e => setEditPlan(ep => ({ ...ep, [k]: type === "number" ? +e.target.value : e.target.value }))} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 8, color: "#f8fafc", padding: "8px 10px", fontSize: 13, boxSizing: "border-box" }} />
                      </div>
                    ))}
                    <div style={{ gridColumn: "1/-1", display: "flex", gap: 8, marginTop: 4 }}>
                      <button onClick={savePlan} style={{ background: "#6366f1", border: "none", color: "#fff", borderRadius: 8, padding: "8px 20px", fontWeight: 700, cursor: "pointer", fontSize: 13 }}>Save Changes</button>
                      <button onClick={() => setEditPlan(null)} style={{ background: "transparent", border: "1px solid #334155", color: "#94a3b8", borderRadius: 8, padding: "8px 20px", fontWeight: 600, cursor: "pointer", fontSize: 13 }}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                    <div style={{ width: 14, height: 14, borderRadius: "50%", background: plan.color, flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <span style={{ color: "#f8fafc", fontWeight: 700, fontSize: 16 }}>{plan.name}</span>
                      <span style={{ marginLeft: 8, color: "#64748b", fontSize: 13 }}>({plan.badge})</span>
                    </div>
                    <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
                      <span style={{ color: "#f59e0b", fontSize: 14, fontWeight: 700 }}>{plan.returnPct}%/mo</span>
                      <span style={{ color: "#64748b", fontSize: 13 }}>₹{plan.min.toLocaleString()} – ₹{plan.max >= 99999999 ? "∞" : plan.max.toLocaleString()}</span>
                    </div>
                    <button onClick={() => setEditPlan({ ...plan })} style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.3)", color: "#6366f1", borderRadius: 8, padding: "6px 16px", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>Edit</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "users" && (
        <div>
          <h3 style={{ color: "#f8fafc", fontWeight: 700, marginBottom: 16 }}>Registered Users ({users.length})</h3>
          {users.length === 0 ? (
            <p style={{ color: "#64748b" }}>No users registered yet.</p>
          ) : (
            <div style={{ display: "grid", gap: 12 }}>
              {users.map(u => (
                <div key={u.id} style={{ background: "#0d1629", border: "1px solid #1e2d4a", borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: "#fff", fontSize: 14, flexShrink: 0 }}>
                    {u.name?.slice(0, 2).toUpperCase()}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: "#f8fafc", fontWeight: 700 }}>{u.name}</div>
                    <div style={{ color: "#64748b", fontSize: 12 }}>{u.email} · {u.phone}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ color: "#f59e0b", fontWeight: 700 }}>{u.investments?.length || 0} investments</div>
                    <div style={{ color: "#10b981", fontSize: 13 }}>₹{(u.investments || []).reduce((s, i) => s + i.earned, 0).toLocaleString("en-IN")} earned</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "settings" && (
        <div style={{ maxWidth: 480 }}>
          <h3 style={{ color: "#f8fafc", fontWeight: 700, marginBottom: 24 }}>Platform Settings</h3>
          {[["Platform Name", "Aurus Trading"], ["Profit Cut (%)", "30"], ["Capital Protection", "100%"], ["Support Email", "support@aurustrading.com"]].map(([l, v]) => (
            <div key={l} style={{ marginBottom: 16 }}>
              <label style={{ color: "#94a3b8", fontSize: 13, fontWeight: 600, display: "block", marginBottom: 6 }}>{l}</label>
              <input defaultValue={v} style={{ width: "100%", background: "#1e293b", border: "1px solid #334155", borderRadius: 10, color: "#f8fafc", padding: "12px 14px", fontSize: 14, boxSizing: "border-box" }} />
            </div>
          ))}
          <button style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", border: "none", color: "#fff", borderRadius: 10, padding: "12px 32px", fontWeight: 700, cursor: "pointer", fontSize: 14 }}>Save Settings</button>
        </div>
      )}
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer style={{ background: "#030609", borderTop: "1px solid #1e2d4a", padding: "48px 24px 28px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: 32, marginBottom: 36 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#f59e0b,#ef4444)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 16, color: "#fff" }}>A</div>
              <span style={{ fontSize: 18, fontWeight: 800, color: "#f8fafc" }}>AURUS <span style={{ color: "#f59e0b" }}>TRADING</span></span>
            </div>
            <p style={{ color: "#475569", fontSize: 13, lineHeight: 1.7 }}>India's trusted commodity & forex investment platform. Capital protected, profits maximized.</p>
          </div>
          <div>
            <h4 style={{ color: "#94a3b8", fontWeight: 700, fontSize: 13, marginBottom: 14, letterSpacing: 0.5 }}>PLATFORM</h4>
            {["home", "markets", "plans", "about"].map(p => (
              <div key={p} onClick={() => setPage(p)} style={{ color: "#475569", fontSize: 14, marginBottom: 8, cursor: "pointer", textTransform: "capitalize" }}>{p}</div>
            ))}
          </div>
          <div>
            <h4 style={{ color: "#94a3b8", fontWeight: 700, fontSize: 13, marginBottom: 14, letterSpacing: 0.5 }}>MARKETS</h4>
            {["Gold (XAUINR)", "Silver (XAGINR)", "USD/INR", "EUR/INR", "Crude Oil"].map(m => (
              <div key={m} style={{ color: "#475569", fontSize: 14, marginBottom: 8 }}>{m}</div>
            ))}
          </div>
          <div>
            <h4 style={{ color: "#94a3b8", fontWeight: 700, fontSize: 13, marginBottom: 14, letterSpacing: 0.5 }}>CONTACT</h4>
            <div style={{ color: "#475569", fontSize: 14, lineHeight: 2 }}>
              📧 support@aurustrading.com<br />
              📞 1800-XXX-XXXX (Toll Free)<br />
              🏢 Mumbai, Maharashtra, India<br />
              🕐 Mon–Sat, 9AM–6PM IST
            </div>
          </div>
        </div>
        <div style={{ borderTop: "1px solid #1e2d4a", paddingTop: 20, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "#334155", fontSize: 12, margin: 0 }}>© 2025 Aurus Trading Pvt. Ltd. · SEBI Reg: INH000XXXXX · CIN: U65999MH2022XXXXXXXXX</p>
          <p style={{ color: "#1e293b", fontSize: 11, margin: 0 }}>Risk Disclaimer: All investments subject to market risk. Past returns not guaranteed.</p>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [adminMode, setAdminMode] = useState(false);
  const [plans, setPlans] = useState(INITIAL_PLANS);

  const bg = { background: "#060a16", minHeight: "100vh", color: "#f8fafc", fontFamily: "'Segoe UI', system-ui, sans-serif" };

  return (
    <div style={bg}>
      <Ticker />
      <Navbar page={page} setPage={setPage} user={user} setUser={setUser} setAdminMode={setAdminMode} />
      {page === "home" && <HomePage setPage={setPage} />}
      {page === "markets" && <MarketsPage />}
      {page === "plans" && <PlansPage plans={plans} setPage={setPage} user={user} />}
      {page === "about" && (
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "60px 24px", color: "#94a3b8", lineHeight: 1.8 }}>
          <h1 style={{ color: "#f8fafc", fontWeight: 800, fontSize: 36, marginBottom: 16 }}>About Aurus Trading</h1>
          <p>Aurus Trading is India's leading commodity and forex investment platform, offering retail investors professional-grade access to Gold, Silver, and Indian currency pair markets.</p>
          <p>Our proprietary model ensures <strong style={{ color: "#f59e0b" }}>100% capital protection</strong> — if trades go negative, our firm absorbs the loss. We earn only when you earn, taking 30% of profits as a performance fee.</p>
          <h3 style={{ color: "#f8fafc", marginTop: 32 }}>Our Markets</h3>
          <ul>{["MCX Gold (XAUINR)", "MCX Silver (XAGINR)", "NSE USD/INR Currency Futures", "NSE EUR/INR · GBP/INR · JPY/INR", "MCX Crude Oil", "MCX Copper & Base Metals"].map(m => <li key={m} style={{ marginBottom: 6 }}>{m}</li>)}</ul>
        </div>
      )}
      {page === "signup" && <AuthPage mode="signup" setPage={setPage} setUser={setUser} setAdminMode={setAdminMode} />}
      {page === "signin" && <AuthPage mode="signin" setPage={setPage} setUser={setUser} setAdminMode={setAdminMode} />}
      {page === "dashboard" && user && !adminMode && <Dashboard user={user} setUser={setUser} plans={plans} />}
      {page === "admin" && adminMode && <AdminPanel plans={plans} setPlans={setPlans} />}
      <Footer setPage={setPage} />
    </div>
  );
}
