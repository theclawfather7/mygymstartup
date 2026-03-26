"use client";
import { useState } from "react";
import Image from "next/image";
import EmailPopup from "./components/EmailPopup";
import ChatWidget from "./components/ChatWidget";

const modules = [
  { num: "01", title: "Foundations of a Successful Trainer", points: ["Characteristics of top earners", "Professionalism, reliability, and client trust", "Why consistency beats perfection"] },
  { num: "02", title: "Training Philosophy & Special Populations", points: ["Functional training, corrective exercise, conditioning & hypertrophy", "Working with elderly and special needs clients", "Identifying your target market"] },
  { num: "03", title: "Business Models in Personal Training", points: ["Box gym vs. private studio vs. ownership", "Renting space to other trainers as additional revenue", "Shared space and reduced overhead", "Location, rent, utilities, accessibility & parking"] },
  { num: "04", title: "Startup Costs & Equipment Strategy", points: ["Setting a fixed equipment budget and sticking to it", "Avoid financing equipment — another monthly bill kills cash flow", "Buying used: Marketplace, Play It Again Sports, OfferUp"] },
  { num: "05", title: "Overhead & Financial Awareness", points: ["Necessary vs. unnecessary expenses", "Insurance: $1M coverage, what it costs, what landlords require", "How overhead impacts pricing, profit, and stress"] },
  { num: "06", title: "Getting Clients: Marketing & Pricing", points: ["Pricing balance: too high limits your market, too low and you work all day without paying bills", "Free marketing: social media, word-of-mouth, referrals", "Targeted ads and marketing on a limited budget"] },
  { num: "07", title: "Supplement Promotion", points: ["Promoting supplements as a trainer", "Ethics, legality, and liability"] },
];

const faqs = [
  {
    q: "Do I need prior business experience?",
    a: "No — and that's the point. Neither Julian nor Dave had any business experience when they opened The Yard Fitness in 2010. This course is exactly what they wish they'd had. If you know how to train people, we'll teach you everything else.",
  },
  {
    q: "Do I need a certification before taking this course?",
    a: "No — but certifications are helpful when it comes to obtaining liability insurance. They also help you look knowledgeable and demonstrate due diligence in the event of a legal situation. We recommend getting certified if you haven't already.",
  },
  {
    q: "I already work at a gym. Is this relevant to me?",
    a: "If you work at a gym — this is exactly for you. Unless you're already running your own facility, this course was built with you in mind.",
  },
  {
    q: "How long does the course take to complete?",
    a: "The course as a whole should only take a few hours to complete. It's designed to be direct and actionable. You can finish it in a single sitting or work through it module by module at your own pace.",
  },
  {
    q: "Is this based on real experience or theory?",
    a: "It's based on the real experience of two independent trainers who opened their own gym in 2010. This is their model — what they actually did, what worked, and what they'd tell themselves before they started.",
  },
  {
    q: "What if I'm in a different market?",
    a: "As long as you're in the gym industry, this is the right market. The fundamentals of location, overhead, and client acquisition apply whether you're opening in Phoenix, New York, or anywhere in between.",
  },
  {
    q: "What do I actually get when I buy?",
    a: "A fast-track path of knowledge — what to do and what not to do when opening a gym. Built from 15+ years of real ownership, compressed into a course you can finish in an afternoon.",
  },
];

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #e8e8e8" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", padding: "1.5rem 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
      >
        <span style={{ fontWeight: 600, fontSize: "1.0625rem", color: "#fff", lineHeight: 1.4 }}>{q}</span>
        <span style={{ color: "#e0e0e0", fontSize: "1.25rem", flexShrink: 0, transition: "transform 0.2s", display: "inline-block", transform: open ? "rotate(45deg)" : "none" }}>+</span>
      </button>
      {open && (
        <p style={{ color: "#e0e0e0", fontSize: "1rem", lineHeight: 1.8, paddingBottom: "1.5rem", margin: 0 }}>{a}</p>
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

  return (
    <main style={{ background: "transparent", color: "#fff" }}>
      <EmailPopup />
      <ChatWidget />

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, width: "100%", zIndex: 50, background: "rgba(10,10,10,0.85)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.1)", padding: "1rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 800, fontSize: "1.0625rem", letterSpacing: "-0.01em", color: "#fff" }}>
          MyGym<span style={{ color: "#ff4444" }}>Startup</span>
        </span>
        <a href="#enroll" style={{ background: "#0f0f0f", color: "#fff", fontWeight: 600, padding: "0.55rem 1.25rem", borderRadius: "6px", fontSize: "0.875rem", letterSpacing: "0.01em" }}>
          Enroll — $197
        </a>
      </nav>

      {/* HERO */}
      <section style={{ padding: "8rem 2rem 6rem", textAlign: "center", position: "relative" }}>
        <div style={{ position: "relative", zIndex: 1, maxWidth: "720px", margin: "0 auto" }}>
          <p style={{ fontSize: "0.875rem", fontWeight: 700, letterSpacing: "0.12em", color: "#fff", textTransform: "uppercase", marginBottom: "1.5rem", textShadow: "0 1px 6px rgba(0,0,0,0.8)", background: "rgba(204,0,0,0.75)", display: "inline-block", padding: "0.3rem 0.875rem", borderRadius: "4px" }}>
            For Personal Trainers &amp; Fitness Coaches
          </p>
          <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, lineHeight: 1.1, letterSpacing: "-0.03em", color: "#fff", marginBottom: "1.75rem" }}>
            Stop training <span style={{ color: "#ff4444" }}>other<br />people&apos;s members.</span>
          </h1>
          <p style={{ fontSize: "1.1875rem", color: "#f0f0f0", lineHeight: 1.75, maxWidth: "540px", margin: "0 auto 1.25rem" }}>
            A practical course for fitness professionals who are ready to open their own gym — built by two owners with 30+ years of combined experience and 15 years of running a successful private facility.
          </p>

          <div style={{ display: "flex", gap: "0.875rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#enroll" style={{ background: "#c00", color: "#fff", fontWeight: 700, padding: "0.9rem 2rem", borderRadius: "8px", fontSize: "1rem" }}>
              Enroll for $197
            </a>
            <a href="#checklist" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", fontWeight: 600, padding: "0.9rem 2rem", borderRadius: "8px", fontSize: "1rem", border: "1px solid rgba(255,255,255,0.3)" }}>
              Free Checklist
            </a>
          </div>
        </div>
      </section>

      {/* NO EXPERIENCE NEEDED */}
      <div style={{ height: "6px", background: "linear-gradient(90deg, #c00 0%, #ff6b6b 50%, #c00 100%)" }} />
      <section style={{ padding: "6rem 2rem", textAlign: "center" }}>
        <div style={{ maxWidth: "640px", margin: "0 auto" }}>
          <p style={{ fontSize: "0.8125rem", fontWeight: 700, letterSpacing: "0.18em", color: "#ff6b6b", textTransform: "uppercase", marginBottom: "1.25rem" }}>The Biggest Barrier — Removed</p>
          <h2 style={{ fontSize: "clamp(2rem, 5vw, 3.25rem)", fontWeight: 900, color: "#fff", lineHeight: 1.1, letterSpacing: "-0.03em", marginBottom: "1.5rem" }}>
            No business experience<br /><span style={{ color: "#ff4444" }}>necessary.</span>
          </h2>
          <p style={{ fontSize: "1.1875rem", color: "#e8e8e8", lineHeight: 1.8, marginBottom: "2.5rem", maxWidth: "500px", margin: "0 auto 2.5rem" }}>
            When Julian and Dave opened The Yard Fitness in 2010, neither of them had ever run a business. No MBA. No mentor. No roadmap. They figured it out — and built something that has lasted 15+ years.
          </p>
          <p style={{ fontSize: "1.1875rem", color: "#fff", fontWeight: 700, lineHeight: 1.8, maxWidth: "500px", margin: "0 auto 0" }}>
            This course is everything they wish they had on day one.<br />You don&apos;t need experience. <span style={{ color: "#ff4444" }}>You just need this.</span>
          </p>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <div style={{ borderTop: "2px solid #0f0f0f", maxWidth: "720px", margin: "0 auto" }} />
      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "6rem 2rem" }}>
        <p style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.12em", color: "#e0e0e0", textTransform: "uppercase", marginBottom: "1rem" }}>What You&apos;ll Learn</p>
        <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.025em", marginBottom: "3rem" }}>
          Everything they don&apos;t teach you<br />at the big box gym.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {[
            { icon: "📍", title: "Find the right location", desc: "Location determines your rent, your utility costs, and your client pool. We'll show you what to look for — and what to avoid." },
            { icon: "💸", title: "Limit your overhead", desc: "Know the difference between necessary and unnecessary expenses. Set an equipment budget and buy smart — used gear from Marketplace, Play It Again Sports, and OfferUp." },
            { icon: "🏋️", title: "Rent space to other trainers", desc: "Having other trainers rent space from you is one of the most effective ways to reduce your overhead and build passive income from day one." },
            { icon: "🛡️", title: "Get the right insurance", desc: "$1M liability coverage typically costs around $150/month. We'll walk you through what you need, what landlords require, and how to find it." },
            { icon: "💰", title: "Price yourself correctly", desc: "Too high and you limit your market. Too low and you're working all day without paying your bills. Learn how to find the balance that actually works." },
            { icon: "📣", title: "Acquire clients on any budget", desc: "Free strategies like social media and referrals, plus how to run targeted ads when you're ready to scale. Build a client base without a big marketing budget." },
          ].map((item) => (
            <div key={item.title} style={{ padding: "1.5rem", background: "transparent", borderRadius: "10px" }}>
              <div style={{ fontSize: "1.5rem", marginBottom: "0.75rem" }}>{item.icon}</div>
              <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#fff", marginBottom: "0.5rem" }}>{item.title}</h3>
              <p style={{ color: "#e0e0e0", fontSize: "0.9375rem", lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WHAT YOU'LL LEARN */}
      <div style={{ height: "6px", background: "linear-gradient(90deg, #c00 0%, #ff6b6b 50%, #c00 100%)" }} />
      <div style={{ borderTop: "2px solid #0f0f0f", maxWidth: "720px", margin: "0 auto" }} />
      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "6rem 2rem" }}>
        <p style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.12em", color: "#e0e0e0", textTransform: "uppercase", marginBottom: "1rem" }}>The Curriculum</p>
        <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.025em", marginBottom: "0.75rem" }}>
          7 modules. Real-world knowledge.
        </h2>
        <p style={{ color: "#e0e0e0", fontSize: "1.0625rem", marginBottom: "3rem", maxWidth: "480px" }}>
          Every module is built from experience — not theory. Work through it in an afternoon.
        </p>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {modules.map((mod) => (
            <div key={mod.num} style={{ borderTop: "1px solid #ebebeb" }}>
              <button
                onClick={() => setOpenModule(openModule === mod.num ? null : mod.num)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: "1.25rem", padding: "1.375rem 0", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
              >
                <span style={{ color: "#e0e0e0", fontWeight: 500, fontSize: "0.8125rem", fontFamily: "monospace", minWidth: "2rem" }}>{mod.num}</span>
                <span style={{ fontWeight: 600, color: "#fff", flex: 1, fontSize: "1.0625rem" }}>{mod.title}</span>
                <span style={{ color: "#e0e0e0", fontSize: "0.875rem", flexShrink: 0, display: "inline-block", transition: "transform 0.2s", transform: openModule === mod.num ? "rotate(180deg)" : "none" }}>▾</span>
              </button>
              {openModule === mod.num && (
                <ul style={{ padding: "0 0 1.5rem 3.25rem", margin: 0, listStyle: "none" }}>
                  {mod.points.map((p) => (
                    <li key={p} style={{ color: "#e0e0e0", fontSize: "0.9375rem", lineHeight: 1.8, display: "flex", gap: "0.625rem" }}>
                      <span style={{ color: "#c00", flexShrink: 0 }}>—</span>{p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <div style={{ borderTop: "1px solid #ebebeb" }} />
        </div>
      </section>

      {/* FREE CHECKLIST */}
      <div style={{ height: "6px", background: "linear-gradient(90deg, #c00 0%, #ff6b6b 50%, #c00 100%)" }} />
      <section id="checklist" style={{ background: "transparent", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: "480px", margin: "0 auto" }}>
          <p style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.12em", color: "#e0e0e0", textTransform: "uppercase", marginBottom: "1rem" }}>Free Download</p>
          <h2 style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)", fontWeight: 800, letterSpacing: "-0.025em", marginBottom: "0.75rem" }}>
            The Gym Startup Checklist
          </h2>
          <p style={{ color: "#e0e0e0", fontSize: "1rem", marginBottom: "2rem" }}>
            25 things every trainer must know before opening their own facility. No fluff.
          </p>
          {submitted ? (
            <div style={{ background: "transparent", border: "1px solid #e0e0e0", borderRadius: "8px", padding: "1.5rem", color: "#fff", fontWeight: 600, fontSize: "1rem" }}>
              ✓ Check your email — it&apos;s on its way.
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap" }}>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{ flex: 1, minWidth: "220px", background: "transparent", border: "1px solid #ddd", borderRadius: "8px", padding: "0.875rem 1.125rem", color: "#fff", fontSize: "1rem", outline: "none" }}
              />
              <button type="submit" disabled={loading}
                style={{ background: "#0f0f0f", color: "#fff", fontWeight: 600, padding: "0.875rem 1.5rem", borderRadius: "8px", fontSize: "0.9375rem", cursor: "pointer", opacity: loading ? 0.6 : 1, border: "none", whiteSpace: "nowrap" }}>
                {loading ? "Sending…" : "Send it free"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* INSTRUCTORS */}
      <div style={{ height: "6px", background: "linear-gradient(90deg, #c00 0%, #ff6b6b 50%, #c00 100%)" }} />
      <section style={{ maxWidth: "720px", margin: "0 auto", padding: "6rem 2rem" }}>
        <p style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.12em", color: "#e0e0e0", textTransform: "uppercase", marginBottom: "1rem" }}>Your Instructors</p>
        <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.025em", marginBottom: "3rem" }}>
          Built by people who&apos;ve done it.
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {[
            {
              first: "Julian",
              name: "Julian Brown",
              photo: "/julian-brown.png",
              credentials: ["Co-Owner of The Yard Fitness", "Certified Personal Trainer", "Nutrition Fitness Specialist", "2021 AAU Mr. Universe", "16+ Years Experience", "No prior business experience when we started"],
            },
            {
              first: "Dave",
              name: "David Reuter",
              photo: "/dave-reuter.png",
              credentials: ["Co-Owner of The Yard Fitness", "B.S. Exercise Physiology", "Former D1 Wrestler & HS Wrestling Coach", "Competitive Bodybuilder", "15+ Years Experience", "No prior business experience when we started"],
            },
          ].map((i) => (
            <div key={i.name} style={{ background: "transparent", borderRadius: "12px", overflow: "hidden" }}>
              {/* Photo on top */}
              <Image src={i.photo} alt={i.name} width={600} height={500} style={{ display: "block", width: "100%", height: "320px", objectFit: "cover", objectPosition: "top" }} />
              {/* Bio below */}
              <div style={{ padding: "1.5rem" }}>
                <div style={{ fontSize: "1.125rem", marginBottom: "0.5rem" }}>🏋️</div>
                <h3 style={{ fontWeight: 900, fontSize: "0.9375rem", color: "#fff", marginBottom: "0.875rem", letterSpacing: "0.08em", textTransform: "uppercase" }}>
                  About {i.first}
                </h3>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {i.credentials.map((c) => (
                    <li key={c} style={{ color: "#e0e0e0", fontSize: "0.9375rem", lineHeight: 2 }}>
                      • {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <div style={{ height: "6px", background: "linear-gradient(90deg, #c00 0%, #ff6b6b 50%, #c00 100%)" }} />
      <section style={{ background: "transparent", padding: "5rem 2rem" }}>
        <div style={{ maxWidth: "720px", margin: "0 auto" }}>
          <p style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.12em", color: "#e0e0e0", textTransform: "uppercase", marginBottom: "1rem" }}>FAQ</p>
          <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.025em", marginBottom: "3rem" }}>
            Common questions.
          </h2>
          <div>
            {faqs.map((item, idx) => (
              <FaqItem key={idx} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* URGENCY BANNER */}
      <div style={{ height: "6px", background: "linear-gradient(90deg, #c00 0%, #ff6b6b 50%, #c00 100%)" }} />
      <section style={{ background: "rgba(204,0,0,0.15)", borderTop: "1px solid rgba(255,100,100,0.3)", borderBottom: "1px solid rgba(255,100,100,0.3)", padding: "1.25rem 2rem", textAlign: "center" }}>
        <p style={{ color: "#fff", fontSize: "0.9375rem", fontWeight: 600, margin: 0 }}>
          🔥 <strong>Founding Member Pricing</strong> — Enroll at $197 before April 25th. Price increases to $297 at launch.
        </p>
      </section>

      {/* ENROLL */}
      <section id="enroll" style={{ maxWidth: "720px", margin: "0 auto", padding: "6rem 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "3rem", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: "0.8125rem", fontWeight: 600, letterSpacing: "0.12em", color: "#e0e0e0", textTransform: "uppercase", marginBottom: "1rem" }}>Founding Member Offer</p>
            <h2 style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", fontWeight: 800, letterSpacing: "-0.025em", lineHeight: 1.15, marginBottom: "1.25rem" }}>
              Own your gym.<br />Keep everything you earn.
            </h2>
            <p style={{ color: "#e0e0e0", fontSize: "1rem", lineHeight: 1.75, marginBottom: "1.5rem" }}>
              One-time payment. Lifetime access. Built by two gym owners who figured it out the hard way so you don&apos;t have to.
            </p>
            {/* Guarantee */}
            <div style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: "8px", padding: "1rem 1.25rem", display: "flex", gap: "0.875rem", alignItems: "flex-start" }}>
              <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>🛡️</span>
              <div>
                <p style={{ color: "#fff", fontWeight: 700, fontSize: "0.9375rem", margin: "0 0 0.25rem" }}>Satisfaction Guarantee</p>
                <p style={{ color: "#e0e0e0", fontSize: "0.875rem", lineHeight: 1.6, margin: 0 }}>Complete the course. If you don&apos;t walk away with a clear plan for opening your gym, contact us within 7 days and we&apos;ll make it right.</p>
              </div>
            </div>
          </div>
          <div style={{ background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "12px", padding: "2.25rem" }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: "0.75rem", marginBottom: "0.375rem" }}>
              <p style={{ fontSize: "3rem", fontWeight: 800, letterSpacing: "-0.04em", color: "#fff", lineHeight: 1, margin: 0 }}>$197</p>
              <p style={{ color: "#ff6b6b", fontSize: "0.875rem", fontWeight: 600, margin: 0 }}>↑ $297 after Apr 25</p>
            </div>
            <p style={{ color: "#e0e0e0", fontSize: "0.8125rem", marginBottom: "1.75rem" }}>Founding member price · One-time · Lifetime access</p>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 2rem" }}>
              {[
                "7 complete modules",
                "Written curriculum & resources",
                "Free Gym Startup Checklist",
                "Lifetime access + future updates",
                "Founding member pricing locked in",
              ].map((item) => (
                <li key={item} style={{ color: "#e8e8e8", fontSize: "0.9375rem", lineHeight: 2, display: "flex", gap: "0.625rem", alignItems: "center" }}>
                  <span style={{ color: "#ff6b6b", fontSize: "0.875rem" }}>✓</span>{item}
                </li>
              ))}
            </ul>
            <a href="#" style={{ display: "block", background: "#c00", color: "#fff", fontWeight: 800, padding: "1.1rem", borderRadius: "8px", fontSize: "1.0625rem", textAlign: "center", letterSpacing: "-0.01em" }}>
              Enroll for $197 →
            </a>
            <p style={{ color: "#e0e0e0", fontSize: "0.8125rem", textAlign: "center", marginTop: "0.875rem" }}>Secure checkout · Instant access</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid #ebebeb", padding: "2.5rem 2rem", textAlign: "center" }}>
        <p style={{ color: "#e0e0e0", fontSize: "0.875rem" }}>
          © {new Date().getFullYear()} MyGym Startup. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
