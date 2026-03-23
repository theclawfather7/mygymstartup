"use client";
import { useState } from "react";

const modules = [
  {
    num: "01",
    title: "Foundations of a Successful Trainer",
    points: [
      "Characteristics of successful personal trainers",
      "Professionalism, reliability, and client trust",
      "The intangibles that separate average trainers from long-term earners",
      "Why showing up consistently matters more than perfection",
    ],
  },
  {
    num: "02",
    title: "Training Philosophy & Special Populations",
    points: [
      "Functional training, corrective exercise, conditioning & hypertrophy",
      "Working with elderly and special needs clients",
      "Identifying and serving your target market group",
    ],
  },
  {
    num: "03",
    title: "Business Models in Personal Training",
    points: [
      "Box gym vs. private studio vs. ownership",
      "Shared space and reduced overhead strategies",
      "Location, rent, utilities, accessibility & parking",
      "Gym etiquette as a business owner",
    ],
  },
  {
    num: "04",
    title: "Startup Costs & Equipment Strategy",
    points: [
      "Starting small and scaling smart",
      "Avoiding monthly equipment payments",
      "Buying used: Facebook Marketplace, Play It Again Sports, OfferUp",
    ],
  },
  {
    num: "05",
    title: "Overhead & Financial Awareness",
    points: [
      "Understanding true overhead: rent, utilities, insurance",
      "How overhead impacts pricing, profit, and stress",
      "Building a sustainable financial foundation",
    ],
  },
  {
    num: "06",
    title: "Getting Clients: Marketing & Pricing",
    points: [
      "Word-of-mouth and referral strategies",
      "Free session referrals and client gift cards",
      "Social media, community exposure, and targeted ads",
      "Pricing strategies that support long-term income",
    ],
  },
  {
    num: "07",
    title: "Supplement Promotion",
    points: [
      "Promoting supplements as a trainer",
      "Risk vs. reward analysis",
      "Ethics, legality, and liability",
    ],
  },
];

const audience = [
  "New personal trainers ready to level up",
  "Independent trainers tired of splitting commissions",
  "Gym trainers considering private training",
  "Trainers who want less stress and more consistency",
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

  return (
    <main className="min-h-screen" style={{ background: "#0a0a0a", color: "#f0f0f0" }}>

      {/* NAV */}
      <nav style={{ background: "rgba(10,10,10,0.95)", borderBottom: "2px solid #cc0000" }}
        className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span style={{ color: "#cc0000", fontWeight: 900, fontSize: "1.25rem", letterSpacing: "-0.02em" }}>
            MY<span style={{ color: "#f0f0f0" }}>GYM</span>
          </span>
          <span style={{ color: "#666", fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
            STARTUP
          </span>
        </div>
        <a href="#enroll" style={{ background: "#cc0000", color: "#fff", fontWeight: 700, padding: "0.5rem 1.5rem", borderRadius: "4px", fontSize: "0.875rem", letterSpacing: "0.05em", textTransform: "uppercase" }}>
          Enroll — $197
        </a>
      </nav>

      {/* HERO */}
      <section
        className="relative flex flex-col items-center justify-center text-center px-6"
        style={{
          minHeight: "100vh",
          paddingTop: "80px",
          backgroundImage: "url('/yard-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.75) 60%, rgba(10,10,10,1) 100%)" }} />

        <div className="relative z-10 max-w-4xl mx-auto">
          <p style={{ color: "#cc0000", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}>
            For Personal Trainers &amp; Fitness Coaches
          </p>
          <h1
            className="yard-title"
            style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)", fontWeight: 900, lineHeight: 1.05, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}
          >
            Stop Training<br />
            <span style={{ color: "#cc0000" }}>Other People&apos;s</span><br />
            Members.
          </h1>
          <p style={{ fontSize: "1.125rem", color: "#ccc", maxWidth: "36rem", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            Learn how to open your own gym — with less overhead, more clients,
            and a business built to last. From two trainers with 30+ years of
            combined experience and 15 years of successful ownership.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#enroll"
              style={{ background: "#cc0000", color: "#fff", fontWeight: 800, padding: "1rem 2.5rem", borderRadius: "4px", fontSize: "1.125rem", textTransform: "uppercase", letterSpacing: "0.05em" }}
            >
              Enroll Now — $197
            </a>
            <a
              href="#checklist"
              style={{ border: "2px solid #f0f0f0", color: "#f0f0f0", fontWeight: 700, padding: "1rem 2.5rem", borderRadius: "4px", fontSize: "1.125rem", textTransform: "uppercase", letterSpacing: "0.05em" }}
            >
              Free Checklist
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1">
          <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, #cc0000, transparent)" }} />
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ background: "#cc0000" }} className="py-6 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-4 text-center">
          {[
            { num: "15+", label: "Years in Business" },
            { num: "2010", label: "Founded in Gilbert, AZ" },
            { num: "7", label: "Modules of Real Knowledge" },
          ].map((s) => (
            <div key={s.label}>
              <div style={{ fontSize: "2rem", fontWeight: 900, color: "#fff" }}>{s.num}</div>
              <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.8)", textTransform: "uppercase", letterSpacing: "0.15em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section style={{ background: "#111" }} className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.75rem)", fontWeight: 900, marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
            You&apos;re Good at Training.<br />
            <span style={{ color: "#cc0000" }}>The Business Side Is a Different Game.</span>
          </h2>
          <p style={{ color: "#aaa", fontSize: "1.0625rem", marginBottom: "3rem", lineHeight: 1.75 }}>
            Most trainers who try to go out on their own struggle — not because they lack skill,
            but because nobody taught them the business. Wrong location. Too much overhead.
            No system to get clients. We fix all three.
          </p>
          <div className="grid md:grid-cols-3 gap-5 text-left">
            {[
              { icon: "📍", title: "Right Location", desc: "Find a space that fits your budget and clientele — without locking into a lease that kills you." },
              { icon: "💸", title: "Limit Overhead", desc: "Start lean, buy smart, keep fixed costs low so profit shows up from day one." },
              { icon: "🏋️", title: "Acquire Clients", desc: "Build a referral engine and pricing strategy that fills your schedule — without ad spend." },
            ].map((item) => (
              <div key={item.title} style={{ background: "#1a1a1a", border: "1px solid #222", borderRadius: "8px", padding: "1.75rem" }}>
                <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>{item.icon}</div>
                <h3 style={{ fontWeight: 800, fontSize: "1.0625rem", marginBottom: "0.5rem", color: "#f0f0f0" }}>{item.title}</h3>
                <p style={{ color: "#888", fontSize: "0.875rem", lineHeight: 1.65 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE CHECKLIST */}
      <section id="checklist" style={{ background: "#0a0a0a", borderTop: "2px solid #cc0000", borderBottom: "2px solid #cc0000" }} className="py-20 px-6">
        <div className="max-w-xl mx-auto text-center">
          <p style={{ color: "#cc0000", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Free Download
          </p>
          <h2 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: "0.75rem" }}>
            The Gym Startup Checklist
          </h2>
          <p style={{ color: "#888", marginBottom: "2rem", lineHeight: 1.7 }}>
            25 things every trainer must know before opening their own facility.
            No fluff. Instant download.
          </p>
          {submitted ? (
            <div style={{ background: "#1a1a1a", border: "2px solid #cc0000", borderRadius: "8px", padding: "1.5rem 2rem", fontWeight: 700, color: "#cc0000", fontSize: "1.125rem" }}>
              ✅ You&apos;re in! Check your email.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                style={{ flex: 1, background: "#1a1a1a", border: "1px solid #333", borderRadius: "4px", padding: "1rem 1.5rem", color: "#f0f0f0", fontSize: "1rem", outline: "none" }}
              />
              <button
                type="submit"
                disabled={loading}
                style={{ background: "#cc0000", color: "#fff", fontWeight: 800, padding: "1rem 2rem", borderRadius: "4px", textTransform: "uppercase", letterSpacing: "0.05em", fontSize: "0.875rem", cursor: "pointer", opacity: loading ? 0.6 : 1 }}
              >
                {loading ? "Sending..." : "Send It Free"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* COURSE MODULES */}
      <section id="curriculum" style={{ background: "#111" }} className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p style={{ color: "#cc0000", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", textAlign: "center", marginBottom: "0.75rem" }}>
            The Curriculum
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.75rem)", fontWeight: 900, textAlign: "center", marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            7 Modules. Real-World Knowledge.<br />
            <span style={{ color: "#cc0000" }}>Zero Fluff.</span>
          </h2>
          <div className="space-y-3">
            {modules.map((mod) => (
              <div
                key={mod.num}
                style={{ background: "#1a1a1a", border: `1px solid ${openModule === mod.num ? "#cc0000" : "#222"}`, borderRadius: "6px", overflow: "hidden", transition: "border-color 0.2s" }}
              >
                <button
                  onClick={() => setOpenModule(openModule === mod.num ? null : mod.num)}
                  className="w-full flex items-center gap-4 px-6 py-5 text-left"
                  style={{ cursor: "pointer", background: "none", border: "none" }}
                >
                  <span style={{ color: "#cc0000", fontWeight: 900, fontSize: "0.875rem", minWidth: "2rem", fontFamily: "monospace" }}>
                    {mod.num}
                  </span>
                  <span style={{ fontWeight: 700, color: "#f0f0f0", flex: 1, fontSize: "1rem" }}>
                    {mod.title}
                  </span>
                  <span style={{ color: "#555", fontSize: "0.75rem", transition: "transform 0.2s", transform: openModule === mod.num ? "rotate(180deg)" : "rotate(0deg)", display: "inline-block" }}>
                    ▼
                  </span>
                </button>
                {openModule === mod.num && (
                  <ul style={{ padding: "0 1.5rem 1.5rem 4.5rem", background: "#141414" }} className="space-y-2">
                    {mod.points.map((p) => (
                      <li key={p} className="flex items-start gap-2" style={{ color: "#999", fontSize: "0.875rem", lineHeight: 1.6 }}>
                        <span style={{ color: "#cc0000", marginTop: "0.2rem", flexShrink: 0 }}>—</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section style={{ background: "#0a0a0a" }} className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 900, marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            This Course Is For You If...
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            {audience.map((item) => (
              <div
                key={item}
                style={{ background: "#1a1a1a", border: "1px solid #222", borderRadius: "6px", padding: "1.25rem 1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}
              >
                <span style={{ color: "#cc0000", fontWeight: 900, fontSize: "1.25rem", flexShrink: 0 }}>✓</span>
                <span style={{ color: "#e0e0e0", fontWeight: 600 }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section style={{ background: "#111", borderTop: "1px solid #1f1f1f" }} className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p style={{ color: "#cc0000", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Your Instructors
          </p>
          <h2 style={{ fontSize: "clamp(1.75rem, 5vw, 2.5rem)", fontWeight: 900, marginBottom: "3rem", letterSpacing: "-0.02em" }}>
            Built by People Who&apos;ve<br />
            <span style={{ color: "#cc0000" }}>Actually Done It.</span>
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              {
                name: "Julian Brown",
                tag: "Owner & Head Trainer",
                credentials: ["2021 AAU Mr. Universe — Classic Physique", "Pro Natural Bodybuilder", "Former Division I Baseball Player", "15+ Years Personal Training Experience"],
                bio: "Co-founded The Yard Fitness in Gilbert, AZ in 2010. Julian combines elite athletic credentials with over a decade of proven business ownership.",
              },
              {
                name: "David Reuter",
                tag: "Owner & Head Trainer",
                credentials: ["Former Division I Wrestler", "Former High School Wrestling Coach", "Competitive Bodybuilder", "15+ Years Fitness Industry Experience"],
                bio: "Co-founder of The Yard Fitness. Dave's background in high-performance athletics and coaching gives him a unique edge in training methodology and gym operations.",
              },
            ].map((instructor) => (
              <div
                key={instructor.name}
                style={{ background: "#1a1a1a", border: "1px solid #222", borderRadius: "8px", padding: "2rem", textAlign: "left" }}
              >
                <div style={{ width: "56px", height: "56px", borderRadius: "4px", background: "#cc0000", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 900, fontSize: "1.375rem", marginBottom: "1.25rem" }}>
                  {instructor.name.charAt(0)}
                </div>
                <h3 style={{ fontWeight: 900, fontSize: "1.25rem", color: "#f0f0f0", marginBottom: "0.25rem" }}>{instructor.name}</h3>
                <p style={{ color: "#cc0000", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.15em", marginBottom: "1rem" }}>{instructor.tag}</p>
                <ul style={{ marginBottom: "1rem" }} className="space-y-1">
                  {instructor.credentials.map((c) => (
                    <li key={c} className="flex items-start gap-2" style={{ color: "#aaa", fontSize: "0.8125rem" }}>
                      <span style={{ color: "#cc0000", flexShrink: 0 }}>▸</span>{c}
                    </li>
                  ))}
                </ul>
                <p style={{ color: "#777", fontSize: "0.8125rem", lineHeight: 1.7, borderTop: "1px solid #222", paddingTop: "1rem" }}>{instructor.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENROLL */}
      <section id="enroll" style={{ background: "#0a0a0a", borderTop: "2px solid #cc0000" }} className="py-24 px-6 text-center">
        <p style={{ color: "#cc0000", fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.3em", textTransform: "uppercase", marginBottom: "1rem" }}>
          Ready to Own Your Gym?
        </p>
        <h2 style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 900, marginBottom: "1rem", letterSpacing: "-0.02em" }}>
          One Course.<br />Everything You Need.
        </h2>
        <p style={{ color: "#888", fontSize: "1.0625rem", maxWidth: "32rem", margin: "0 auto 3rem", lineHeight: 1.7 }}>
          One-time payment. Lifetime access. Go from trainer to owner — without the guesswork.
        </p>

        <div style={{ display: "inline-block", background: "#111", border: "2px solid #222", borderRadius: "12px", padding: "2.5rem 3rem", marginBottom: "2rem", textAlign: "left", minWidth: "320px" }}>
          <p style={{ color: "#666", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.2em", marginBottom: "0.5rem" }}>Full Course Access</p>
          <p style={{ fontSize: "4rem", fontWeight: 900, color: "#cc0000", lineHeight: 1, marginBottom: "0.25rem" }}>$197</p>
          <p style={{ color: "#555", fontSize: "0.8125rem", marginBottom: "1.75rem" }}>One-time · Lifetime access</p>
          <ul className="space-y-2" style={{ borderTop: "1px solid #1f1f1f", paddingTop: "1.5rem" }}>
            {[
              "7 complete modules",
              "Written curriculum + resources",
              "Free Gym Startup Checklist included",
              "30+ years of real-world experience",
              "Built by active gym owners",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3" style={{ color: "#ccc", fontSize: "0.875rem" }}>
                <span style={{ color: "#cc0000", fontWeight: 900 }}>✓</span>{item}
              </li>
            ))}
          </ul>
        </div>

        <div className="block">
          <a
            href="#"
            style={{ display: "inline-block", background: "#cc0000", color: "#fff", fontWeight: 900, padding: "1.125rem 3.5rem", borderRadius: "4px", fontSize: "1.125rem", textTransform: "uppercase", letterSpacing: "0.08em" }}
          >
            Enroll Now — $197
          </a>
          <p style={{ color: "#444", fontSize: "0.8125rem", marginTop: "1rem" }}>Secure checkout · Instant access</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid #1a1a1a", padding: "2rem 1.5rem", textAlign: "center" }}>
        <p style={{ color: "#cc0000", fontWeight: 900, fontSize: "1rem", marginBottom: "0.25rem" }}>
          MY<span style={{ color: "#f0f0f0" }}>GYM</span> STARTUP
        </p>
        <p style={{ color: "#333", fontSize: "0.75rem", marginBottom: "0.5rem" }}>
          Powered by{" "}
          <a href="https://www.theyardfitnessaz.com" target="_blank" rel="noopener noreferrer" style={{ color: "#555" }}>
            The Yard Fitness · Gilbert, AZ
          </a>
        </p>
        <p style={{ color: "#222", fontSize: "0.75rem" }}>© {new Date().getFullYear()} MyGym Startup. All rights reserved.</p>
      </footer>
    </main>
  );
}
