"use client";
import { useState } from "react";
import EmailPopup from "./components/EmailPopup";

const modules = [
  { num: "01", title: "Foundations of a Successful Trainer", points: ["Characteristics of top earners", "Professionalism, reliability, and client trust", "Why consistency beats perfection"] },
  { num: "02", title: "Training Philosophy & Special Populations", points: ["Functional training, corrective exercise, conditioning & hypertrophy", "Working with elderly and special needs clients", "Identifying your target market"] },
  { num: "03", title: "Business Models in Personal Training", points: ["Box gym vs. private studio vs. ownership", "Shared space and reduced overhead", "Location, rent, utilities, accessibility & parking"] },
  { num: "04", title: "Startup Costs & Equipment Strategy", points: ["Starting small and scaling smart", "Avoid monthly equipment payments", "Buying used: Marketplace, Play It Again Sports, OfferUp"] },
  { num: "05", title: "Overhead & Financial Awareness", points: ["True overhead: rent, utilities, insurance", "How overhead impacts pricing, profit, and stress"] },
  { num: "06", title: "Getting Clients: Marketing & Pricing", points: ["Word-of-mouth and referral systems", "Social media, community exposure, targeted ads", "Pricing strategies for long-term income"] },
  { num: "07", title: "Supplement Promotion", points: ["Promoting supplements as a trainer", "Ethics, legality, and liability"] },
];

function FaqItem({ q, a, R }: { q: string; a: string; R: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: "#1a1a1a", border: `1px solid ${open ? R : "#242424"}`, borderRadius: "6px", overflow: "hidden" }}>
      <button onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", alignItems: "center", gap: "1rem", padding: "1.25rem 1.5rem", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
        <span style={{ fontWeight: 700, color: "#f0f0f0", flex: 1, fontSize: "1.0625rem", lineHeight: 1.4 }}>{q}</span>
        <span style={{ color: open ? R : "#555", fontSize: "1.25rem", flexShrink: 0, transform: open ? "rotate(45deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>+</span>
      </button>
      {open && (
        <div style={{ padding: "0 1.5rem 1.5rem", background: "#141414" }}>
          <p style={{ color: "#aaa", fontSize: "1rem", lineHeight: 1.8, margin: 0 }}>{a}</p>
        </div>
      )}
    </div>
  );
}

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

  return (
    <main style={{ background: "#0a0a0a", color: "#f0f0f0", fontFamily: "Inter, sans-serif" }}>
      <EmailPopup />

      {/* NAV */}
      <nav style={{ background: "rgba(10,10,10,0.97)", borderBottom: `2px solid ${R}`, position: "fixed", top: 0, width: "100%", zIndex: 50, padding: "1.1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 900, fontSize: "1.25rem", letterSpacing: "-0.02em" }}>
          MY<span style={{ color: R }}>GYM</span> STARTUP
        </span>
        <a href="#enroll" style={{ background: R, color: "#fff", fontWeight: 700, padding: "0.6rem 1.25rem", borderRadius: "4px", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" }}>
          Enroll $197
        </a>
      </nav>

      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", textAlign: "center", padding: "8rem 2rem 5rem",
        background: "linear-gradient(160deg, #0a0a0a 0%, #1a0000 50%, #0a0a0a 100%)",
        position: "relative"
      }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 40%, rgba(204,0,0,0.1) 0%, transparent 70%)" }} />
        <div style={{ position: "relative", zIndex: 1, maxWidth: "48rem", margin: "0 auto" }}>
          <p style={{ color: R, fontWeight: 700, fontSize: "0.85rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "1.5rem" }}>
            For Personal Trainers &amp; Fitness Coaches
          </p>
          <h1 style={{ fontSize: "clamp(3rem, 9vw, 5.5rem)", fontWeight: 900, lineHeight: 1.05, marginBottom: "1.5rem", letterSpacing: "-0.03em" }}>
            Stop Training<br />
            <span style={{ color: R }}>Other People&apos;s</span> Members.
          </h1>
          <p style={{ color: "#c0c0c0", fontSize: "1.25rem", lineHeight: 1.8, marginBottom: "2.75rem", maxWidth: "38rem", margin: "0 auto 2.75rem" }}>
            Open your own gym — less overhead, more clients, built to last.
            From two gym owners with 30+ years of combined experience.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#enroll" style={{ background: R, color: "#fff", fontWeight: 800, padding: "1.1rem 2.75rem", borderRadius: "4px", fontSize: "1.125rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Enroll — $197
            </a>
            <a href="#checklist" style={{ border: "2px solid #555", color: "#e0e0e0", fontWeight: 700, padding: "1.1rem 2.75rem", borderRadius: "4px", fontSize: "1.125rem", textTransform: "uppercase", letterSpacing: "0.06em" }}>
              Free Checklist
            </a>
          </div>
        </div>
      </section>

      {/* FREE CHECKLIST */}
      <section id="checklist" style={{ background: "#111", borderTop: `2px solid ${R}`, borderBottom: `2px solid ${R}`, padding: "5rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "38rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "0.75rem" }}>Free: The Gym Startup Checklist</h2>
          <p style={{ color: "#999", fontSize: "1.125rem", marginBottom: "2rem", lineHeight: 1.7 }}>
            25 things every trainer must know before opening their own facility.
          </p>
          {submitted ? (
            <div style={{ background: "#1a1a1a", border: `2px solid ${R}`, borderRadius: "6px", padding: "1.5rem", fontWeight: 700, color: R, fontSize: "1.125rem" }}>
              ✅ Check your email!
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{ flex: 1, minWidth: "220px", background: "#1a1a1a", border: "1px solid #444", borderRadius: "4px", padding: "1rem 1.25rem", color: "#f0f0f0", fontSize: "1.0625rem", outline: "none" }}
              />
              <button type="submit" disabled={loading}
                style={{ background: R, color: "#fff", fontWeight: 800, padding: "1rem 2rem", borderRadius: "4px", textTransform: "uppercase", letterSpacing: "0.06em", fontSize: "0.9375rem", cursor: "pointer", opacity: loading ? 0.6 : 1, border: "none" }}>
                {loading ? "..." : "Send It Free"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* MODULES */}
      <section id="curriculum" style={{ background: "#0a0a0a", padding: "6rem 2rem" }}>
        <div style={{ maxWidth: "44rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", fontWeight: 900, marginBottom: "3rem", textAlign: "center", letterSpacing: "-0.02em" }}>
            7 Modules. <span style={{ color: R }}>Zero Fluff.</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {modules.map((mod) => (
              <div key={mod.num} style={{ background: "#111", border: `1px solid ${openModule === mod.num ? R : "#242424"}`, borderRadius: "6px", overflow: "hidden" }}>
                <button onClick={() => setOpenModule(openModule === mod.num ? null : mod.num)}
                  style={{ width: "100%", display: "flex", alignItems: "center", gap: "1.25rem", padding: "1.25rem 1.5rem", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ color: R, fontWeight: 900, fontSize: "0.875rem", fontFamily: "monospace", minWidth: "2rem" }}>{mod.num}</span>
                  <span style={{ fontWeight: 700, color: "#f0f0f0", flex: 1, fontSize: "1.0625rem" }}>{mod.title}</span>
                  <span style={{ color: "#555", fontSize: "0.75rem", transform: openModule === mod.num ? "rotate(180deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>▼</span>
                </button>
                {openModule === mod.num && (
                  <ul style={{ padding: "0.25rem 1.5rem 1.5rem 4.25rem", background: "#0d0d0d", listStyle: "none", margin: 0 }}>
                    {mod.points.map((p) => (
                      <li key={p} style={{ color: "#aaa", fontSize: "1rem", lineHeight: 1.8, display: "flex", gap: "0.625rem" }}>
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
      <section style={{ background: "#111", borderTop: "1px solid #1a1a1a", padding: "6rem 2rem" }}>
        <div style={{ maxWidth: "44rem", margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", fontWeight: 900, marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Built by People Who&apos;ve <span style={{ color: R }}>Done It.</span>
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(270px, 1fr))", gap: "1.25rem", textAlign: "left" }}>
            {[
              {
                name: "Julian Brown",
                photo: "/julian-brown.png",
                credentials: ["2021 AAU Mr. Universe — Classic Physique", "Pro Natural Bodybuilder", "Former D1 Baseball Player", "15+ Years Personal Training"],
              },
              {
                name: "David Reuter",
                photo: "/dave-reuter.png",
                credentials: ["Former D1 Wrestler & HS Wrestling Coach", "Competitive Bodybuilder", "15+ Years Fitness Industry", "Co-owner since 2010"],
              },
            ].map((i) => (
              <div key={i.name} style={{ background: "#1a1a1a", border: "1px solid #2a2a2a", borderRadius: "8px", overflow: "hidden" }}>
                <img src={i.photo} alt={i.name} style={{ width: "100%", aspectRatio: "1/1", objectFit: "cover", objectPosition: "top", display: "block" }} />
                <div style={{ padding: "1.5rem" }}>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {i.credentials.map((c) => (
                      <li key={c} style={{ color: "#aaa", fontSize: "1rem", lineHeight: 2, display: "flex", gap: "0.625rem" }}>
                        <span style={{ color: R, flexShrink: 0 }}>▸</span>{c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ background: "#111", borderTop: "1px solid #1a1a1a", padding: "6rem 2rem" }}>
        <div style={{ maxWidth: "44rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 2.75rem)", fontWeight: 900, marginBottom: "3rem", textAlign: "center", letterSpacing: "-0.02em" }}>
            Common <span style={{ color: R }}>Questions</span>
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            {[
              {
                q: "Do I need a certification before taking this course?",
                a: "No. This course is about the business side of owning a gym — finding a location, managing overhead, and acquiring clients. If you're already training clients (certified or not), you have everything you need to get value from this material.",
              },
              {
                q: "I already work at a gym. Is this relevant to me?",
                a: "Yes — that's exactly who this is for. If you're splitting revenue with a box gym and wondering what it would look like to keep everything you earn, this course walks you through exactly how to make that transition.",
              },
              {
                q: "How long does the course take to complete?",
                a: "The course is self-paced with lifetime access. Most people work through it in a weekend. The material is written to be actionable, not padded — you'll be done before you know it and already thinking about your next move.",
              },
              {
                q: "Is this based on real experience or theory?",
                a: "Real experience. Julian and Dave have been running The Yard Fitness in Gilbert, AZ since 2010. Everything in this course reflects decisions they've actually made — what worked, what didn't, and what they'd do differently.",
              },
              {
                q: "What if I'm in a different market — not Arizona?",
                a: "The principles apply everywhere. Location strategy, overhead management, equipment buying, and client acquisition work the same whether you're in Phoenix, Chicago, or Miami. The specifics of your market will vary; the framework doesn't.",
              },
              {
                q: "What do I actually get when I buy?",
                a: "Immediate access to the full course portal: 7 written modules covering every stage of opening and running your own training facility. You'll also receive the free Gym Startup Checklist. All content is accessible online — no downloads required.",
              },
            ].map((item, idx) => (
              <FaqItem key={idx} q={item.q} a={item.a} R={R} />
            ))}
          </div>
        </div>
      </section>

      {/* ENROLL */}
      <section id="enroll" style={{ background: "#0a0a0a", borderTop: `2px solid ${R}`, padding: "6rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "30rem", margin: "0 auto" }}>
          <h2 style={{ fontSize: "clamp(2.25rem, 6vw, 3.25rem)", fontWeight: 900, marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>Own Your Gym.</h2>
          <p style={{ color: "#777", fontSize: "1.125rem", marginBottom: "3rem" }}>One-time payment. Lifetime access.</p>
          <div style={{ background: "#111", border: "1px solid #252525", borderRadius: "10px", padding: "2.5rem", marginBottom: "1.5rem" }}>
            <p style={{ color: "#555", fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "0.5rem" }}>Full Course Access</p>
            <p style={{ fontSize: "4rem", fontWeight: 900, color: R, lineHeight: 1, marginBottom: "2rem" }}>$197</p>
            <ul style={{ textAlign: "left", listStyle: "none", padding: 0, margin: "0 0 2rem" }}>
              {["7 complete modules", "Written curriculum & resources", "Free Gym Startup Checklist", "Built by active gym owners"].map((item) => (
                <li key={item} style={{ color: "#ccc", fontSize: "1.0625rem", lineHeight: 2.1, display: "flex", gap: "0.75rem" }}>
                  <span style={{ color: R }}>✓</span>{item}
                </li>
              ))}
            </ul>
            <a href="#" style={{ display: "block", background: R, color: "#fff", fontWeight: 900, padding: "1.1rem", borderRadius: "4px", fontSize: "1.0625rem", textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Enroll Now — $197
            </a>
          </div>
          <p style={{ color: "#333", fontSize: "0.875rem" }}>Secure checkout · Instant access</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid #111", padding: "2rem", textAlign: "center" }}>
        <p style={{ color: "#2a2a2a", fontSize: "0.875rem" }}>
          © {new Date().getFullYear()} MyGym Startup ·{" "}
          <a href="https://www.theyardfitnessaz.com" target="_blank" rel="noopener noreferrer" style={{ color: "#3a3a3a" }}>The Yard Fitness · Gilbert, AZ</a>
        </p>
      </footer>
    </main>
  );
}
