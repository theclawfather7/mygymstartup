"use client";
import { useState } from "react";

const modules = [
  { num: "01", title: "Foundations of a Successful Trainer", points: ["Characteristics of top earners", "Professionalism, reliability, and client trust", "Why consistency beats perfection"] },
  { num: "02", title: "Training Philosophy & Special Populations", points: ["Functional training, corrective exercise, conditioning & hypertrophy", "Working with elderly and special needs clients", "Identifying your target market"] },
  { num: "03", title: "Business Models in Personal Training", points: ["Box gym vs. private studio vs. ownership", "Shared space and reduced overhead", "Location, rent, utilities, accessibility & parking"] },
  { num: "04", title: "Startup Costs & Equipment Strategy", points: ["Starting small and scaling smart", "Avoid monthly equipment payments", "Buying used: Marketplace, Play It Again Sports, OfferUp"] },
  { num: "05", title: "Overhead & Financial Awareness", points: ["True overhead: rent, utilities, insurance", "How overhead impacts pricing, profit, and stress"] },
  { num: "06", title: "Getting Clients: Marketing & Pricing", points: ["Word-of-mouth and referral systems", "Social media, community exposure, targeted ads", "Pricing strategies for long-term income"] },
  { num: "07", title: "Supplement Promotion", points: ["Promoting supplements as a trainer", "Ethics, legality, and liability"] },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [openModule, setOpenModule] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  };

  const R = "#cc0000";
  const dark = { background: "#0a0a0a", color: "#f0f0f0" };

  return (
    <main style={dark}>

      {/* NAV */}
      <nav style={{ background: "rgba(10,10,10,0.96)", borderBottom: `2px solid ${R}`, position: "fixed", top: 0, width: "100%", zIndex: 50, padding: "1rem 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 900, fontSize: "1.125rem", letterSpacing: "-0.02em" }}>
          MY<span style={{ color: R }}>GYM</span> STARTUP
        </span>
        <a href="#enroll" style={{ background: R, color: "#fff", fontWeight: 700, padding: "0.5rem 1.25rem", borderRadius: "4px", fontSize: "0.8125rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
          Enroll — $197
        </a>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "8rem 1.5rem 5rem", background: "linear-gradient(160deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)", position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 40%, rgba(204,0,0,0.1) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "44rem", margin: "0 auto" }}>
          <p style={{ color: R, fontWeight: 700, fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1.25rem" }}>
            For Personal Trainers &amp; Fitness Coaches
          </p>
          <h1 style={{ fontSize: "clamp(2.75rem, 8vw, 5rem)", fontWeight: 900, lineHeight: 1.05, marginBottom: "1.25rem", letterSpacing: "-0.03em", textShadow: "3px 3px 0 #000" }}>
            Stop Training<br />
            <span style={{ color: R }}>Other People&apos;s</span> Members.
          </h1>
          <p style={{ color: "#aaa", fontSize: "1.0625rem", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: "34rem", margin: "0 auto 2.5rem" }}>
            Open your own gym facility — less overhead, more clients, built to last.
            From two trainers with 30+ years of experience and 15 years of real ownership.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#enroll" style={{ background: R, color: "#fff", fontWeight: 800, padding: "1rem 2.5rem", borderRadius: "4px", fontSize: "1.0625rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Enroll — $197
            </a>
            <a href="#checklist" style={{ border: "2px solid #444", color: "#ccc", fontWeight: 700, padding: "1rem 2.5rem", borderRadius: "4px", fontSize: "1.0625rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              Free Checklist
            </a>
          </div>
        </div>
      </section>

      {/* FREE CHECKLIST */}
      <section id="checklist" style={{ background: "#111", borderTop: `2px solid ${R}`, borderBottom: `2px solid ${R}`, padding: "4rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "36rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 900, marginBottom: "0.5rem" }}>Free: The Gym Startup Checklist</h2>
          <p style={{ color: "#777", marginBottom: "1.75rem" }}>25 things every trainer must know before opening their own facility.</p>
          {submitted ? (
            <div style={{ background: "#1a1a1a", border: `2px solid ${R}`, borderRadius: "6px", padding: "1.25rem", fontWeight: 700, color: R }}>✅ Check your email!</div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address"
                style={{ flex: 1, minWidth: "200px", background: "#1a1a1a", border: "1px solid #333", borderRadius: "4px", padding: "0.875rem 1.25rem", color: "#f0f0f0", fontSize: "1rem", outline: "none" }} />
              <button type="submit" disabled={loading}
                style={{ background: R, color: "#fff", fontWeight: 800, padding: "0.875rem 1.75rem", borderRadius: "4px", textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.875rem", cursor: "pointer", opacity: loading ? 0.6 : 1, border: "none" }}>
                {loading ? "..." : "Send It Free"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* MODULES */}
      <section id="curriculum" style={{ background: "#0a0a0a", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "42rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 900, marginBottom: "2.5rem", textAlign: "center", letterSpacing: "-0.02em" }}>
            7 Modules. <span style={{ color: R }}>Zero Fluff.</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {modules.map((mod) => (
              <div key={mod.num} style={{ background: "#111", border: `1px solid ${openModule === mod.num ? R : "#1f1f1f"}`, borderRadius: "6px", overflow: "hidden" }}>
                <button onClick={() => setOpenModule(openModule === mod.num ? null : mod.num)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "1rem", padding: "1.125rem 1.25rem", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ color: R, fontWeight: 900, fontSize: "0.8125rem", fontFamily: "monospace", minWidth: "1.75rem" }}>{mod.num}</span>
                  <span style={{ fontWeight: 700, color: "#f0f0f0", flex: 1 }}>{mod.title}</span>
                  <span style={{ color: "#555", fontSize: "0.7rem", transform: openModule === mod.num ? "rotate(180deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>▼</span>
                </button>
                {openModule === mod.num && (
                  <ul style={{ padding: "0 1.25rem 1.25rem 3.5rem", background: "#0d0d0d" }}>
                    {mod.points.map((p) => (
                      <li key={p} style={{ color: "#888", fontSize: "0.875rem", lineHeight: 1.7, display: "flex", gap: "0.5rem" }}>
                        <span style={{ color: R, flexShrink: 0 }}>—</span>{p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section style={{ background: "#111", borderTop: "1px solid #1a1a1a", padding: "5rem 1.5rem" }}>
        <div style={{ maxWidth: "42rem", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 900, marginBottom: "2.5rem", letterSpacing: "-0.02em" }}>
            Built by People Who&apos;ve <span style={{ color: R }}>Done It.</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.25rem", textAlign: "left" }}>
            {[
              {
                name: "Julian Brown",
                credentials: ["2021 AAU Mr. Universe — Classic Physique", "Pro Natural Bodybuilder", "Former D1 Baseball Player", "15+ Yrs Personal Training"],
              },
              {
                name: "David Reuter",
                credentials: ["Former D1 Wrestler & HS Wrestling Coach", "Competitive Bodybuilder", "15+ Yrs Fitness Industry", "Co-owner since 2010"],
              },
            ].map((i) => (
              <div key={i.name} style={{ background: "#1a1a1a", border: "1px solid #222", borderRadius: "8px", padding: "1.5rem" }}>
                <div style={{ width: "44px", height: "44px", background: R, borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "1.125rem", color: "#fff", marginBottom: "1rem" }}>
                  {i.name.charAt(0)}
                </div>
                <h3 style={{ fontWeight: 900, fontSize: "1.0625rem", marginBottom: "0.75rem" }}>{i.name}</h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {i.credentials.map((c) => (
                    <li key={c} style={{ color: "#888", fontSize: "0.8125rem", lineHeight: 1.8, display: "flex", gap: "0.5rem" }}>
                      <span style={{ color: R }}>▸</span>{c}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENROLL */}
      <section id="enroll" style={{ background: "#0a0a0a", borderTop: `2px solid ${R}`, padding: "5rem 1.5rem", textAlign: "center" }}>
        <div style={{ maxWidth: "28rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(2rem, 6vw, 3rem)", fontWeight: 900, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>Own Your Gym.</h2>
          <p style={{ color: "#666", marginBottom: "2.5rem" }}>One-time payment. Lifetime access.</p>
          <div style={{ background: "#111", border: "1px solid #222", borderRadius: "10px", padding: "2rem", marginBottom: "1.5rem" }}>
            <p style={{ color: "#444", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "0.5rem" }}>Full Course Access</p>
            <p style={{ fontSize: "3.5rem", fontWeight: 900, color: R, lineHeight: 1, marginBottom: "1.5rem" }}>$197</p>
            <ul style={{ textAlign: "left", listStyle: "none", padding: 0, margin: "0 0 1.5rem" }}>
              {["7 complete modules", "Written curriculum & resources", "Free Gym Startup Checklist", "Built by active gym owners"].map((item) => (
                <li key={item} style={{ color: "#bbb", fontSize: "0.875rem", lineHeight: 2, display: "flex", gap: "0.625rem" }}>
                  <span style={{ color: R }}>✓</span>{item}
                </li>
              ))}
            </ul>
            <a href="#" style={{ display: "block", background: R, color: "#fff", fontWeight: 900, padding: "1rem", borderRadius: "4px", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Enroll Now — $197
            </a>
          </div>
          <p style={{ color: "#333", fontSize: "0.75rem" }}>Secure checkout · Instant access</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid #111", padding: "1.5rem", textAlign: "center" }}>
        <p style={{ color: "#222", fontSize: "0.75rem" }}>
          © {new Date().getFullYear()} MyGym Startup ·{" "}
          <a href="https://www.theyardfitnessaz.com" target="_blank" rel="noopener noreferrer" style={{ color: "#333" }}>The Yard Fitness · Gilbert, AZ</a>
        </p>
      </footer>
    </main>
  );
}
