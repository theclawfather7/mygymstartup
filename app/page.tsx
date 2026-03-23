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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Placeholder — wire to Resend/Mailchimp later
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
  };

  return (
    <main className="min-h-screen font-sans">
      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 bg-[#1a1a2e] text-white px-6 py-4 flex justify-between items-center">
        <span className="font-bold text-lg tracking-tight">MyGym Startup</span>
        <a
          href="#enroll"
          className="bg-[#e94560] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-red-600 transition"
        >
          Enroll — $197
        </a>
      </nav>

      {/* HERO */}
      <section className="bg-[#1a1a2e] text-white pt-32 pb-20 px-6 text-center">
        <p className="text-[#e94560] text-sm font-semibold uppercase tracking-widest mb-4">
          For Personal Trainers & Fitness Coaches
        </p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl mx-auto mb-6">
          Stop Training Other People&apos;s Members.
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
          Learn how to open your own gym facility — with less overhead, more
          clients, and a business that actually lasts. From trainers with 30+
          years of combined experience and 15 years of successful ownership.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#enroll"
            className="bg-[#e94560] text-white font-bold px-8 py-4 rounded-full text-lg hover:bg-red-600 transition"
          >
            Enroll Now — $197
          </a>
          <a
            href="#checklist"
            className="border border-white text-white font-semibold px-8 py-4 rounded-full text-lg hover:bg-white hover:text-[#1a1a2e] transition"
          >
            Get Free Checklist
          </a>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="bg-[#f5f5f5] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-[#1a1a2e]">
            You&apos;re Good at Training. But the Business Side Is a Different Game.
          </h2>
          <p className="text-gray-600 text-lg mb-8">
            Most trainers who try to open their own facility struggle — not
            because they lack skill, but because nobody taught them the
            business. Wrong location. Too much overhead. No system to get
            clients. We fix all three.
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: "📍",
                title: "Right Location",
                desc: "Find a space that works for your budget, clientele, and growth — without locking into bad leases.",
              },
              {
                icon: "💸",
                title: "Limit Overhead",
                desc: "Learn how to start lean, buy smart, and keep fixed costs low so profit shows up faster.",
              },
              {
                icon: "🏋️",
                title: "Acquire Clients",
                desc: "Build a referral engine and pricing strategy that fills your schedule without ad spend.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-white rounded-2xl p-6 shadow-sm">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FREE CHECKLIST */}
      <section id="checklist" className="bg-[#e94560] py-20 px-6 text-white">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-3">
            Free: The Gym Startup Checklist
          </h2>
          <p className="text-red-100 mb-8">
            25 things every trainer must know before opening their own facility.
            No fluff. Instant download.
          </p>
          {submitted ? (
            <div className="bg-white text-[#e94560] font-bold rounded-2xl py-6 px-8 text-lg">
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
                className="flex-1 rounded-full px-6 py-4 text-[#1a1a2e] text-base outline-none"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-[#1a1a2e] text-white font-bold px-8 py-4 rounded-full hover:bg-gray-900 transition disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send It Free"}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* COURSE MODULES */}
      <section id="curriculum" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <p className="text-[#e94560] text-sm font-semibold uppercase tracking-widest text-center mb-3">
            What You&apos;ll Learn
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#1a1a2e]">
            7 Modules. Real-World Knowledge. Zero Fluff.
          </h2>
          <div className="space-y-4">
            {modules.map((mod) => (
              <details
                key={mod.num}
                className="border border-gray-200 rounded-2xl overflow-hidden group"
              >
                <summary className="flex items-center gap-4 px-6 py-5 cursor-pointer list-none hover:bg-gray-50 transition">
                  <span className="text-[#e94560] font-bold text-sm w-8">
                    {mod.num}
                  </span>
                  <span className="font-semibold text-[#1a1a2e] flex-1">
                    {mod.title}
                  </span>
                  <span className="text-gray-400 text-sm group-open:rotate-180 transition-transform">
                    ▼
                  </span>
                </summary>
                <ul className="px-6 pb-5 pt-2 space-y-2 bg-gray-50">
                  {mod.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-gray-600 text-sm">
                      <span className="text-[#e94560] mt-0.5">✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="bg-[#f5f5f5] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10 text-[#1a1a2e]">
            This Course Is For You If...
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 text-left">
            {audience.map((item) => (
              <div
                key={item}
                className="bg-white rounded-2xl px-6 py-5 flex items-center gap-3 shadow-sm"
              >
                <span className="text-[#e94560] text-xl">✓</span>
                <span className="text-[#1a1a2e] font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INSTRUCTORS */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[#e94560] text-sm font-semibold uppercase tracking-widest mb-3">
            Your Instructors
          </p>
          <h2 className="text-3xl font-bold mb-12 text-[#1a1a2e]">
            Built by People Who&apos;ve Actually Done It
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {[
              {
                name: "Julian Brown",
                bio: "2021 AAU Mr. Universe — Classic Physique Division. Pro natural bodybuilder and former Division I baseball player. Julian has 15+ years of personal training experience and has co-owned a successful private training business in the greater Phoenix area since 2010. He brings elite athletic pedigree and real-world business results to every client he coaches.",
              },
              {
                name: "David Reuter",
                bio: "Former Division I wrestler, high school wrestling coach, and competitive bodybuilder with 15+ years of fitness industry experience. David has co-built and operated a thriving personal training business in Phoenix since 2010. His background in high-performance athletics gives him a unique edge in training methodology and client retention.",
              },
            ].map((instructor) => (
              <div
                key={instructor.name}
                className="bg-[#f5f5f5] rounded-2xl p-8 text-left"
              >
                <div className="w-16 h-16 rounded-full bg-[#1a1a2e] flex items-center justify-center text-white font-bold text-xl mb-4">
                  {instructor.name.charAt(0)}
                </div>
                <h3 className="font-bold text-xl mb-3 text-[#1a1a2e]">
                  {instructor.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {instructor.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENROLL CTA */}
      <section id="enroll" className="bg-[#1a1a2e] text-white py-24 px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Ready to Own Your Gym?
        </h2>
        <p className="text-gray-300 text-lg max-w-xl mx-auto mb-10">
          One-time payment. Lifetime access. Everything you need to go from
          trainer to owner — without the guesswork.
        </p>
        <div className="inline-block bg-white text-[#1a1a2e] rounded-3xl px-10 py-8 shadow-xl mb-8">
          <p className="text-sm text-gray-500 uppercase tracking-widest mb-1">
            Full Course Access
          </p>
          <p className="text-6xl font-bold text-[#e94560] mb-1">$197</p>
          <p className="text-gray-500 text-sm">One-time · Lifetime access</p>
          <ul className="text-left mt-6 space-y-2 text-sm text-gray-600">
            <li className="flex gap-2"><span className="text-[#e94560]">✓</span> 7 complete modules</li>
            <li className="flex gap-2"><span className="text-[#e94560]">✓</span> Written curriculum + resources</li>
            <li className="flex gap-2"><span className="text-[#e94560]">✓</span> Free Gym Startup Checklist included</li>
            <li className="flex gap-2"><span className="text-[#e94560]">✓</span> 30+ years of real-world experience distilled</li>
          </ul>
        </div>
        <div className="block">
          <a
            href="#"
            className="bg-[#e94560] text-white font-bold px-12 py-5 rounded-full text-xl hover:bg-red-600 transition inline-block"
          >
            Enroll Now — $197
          </a>
          <p className="text-gray-500 text-sm mt-4">
            Secure checkout · Instant access
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111] text-gray-500 text-sm py-8 px-6 text-center">
        <p>© {new Date().getFullYear()} MyGym Startup. All rights reserved.</p>
        <p className="mt-1">
          <a href="https://www.theyardfitnessaz.com" className="hover:text-white transition" target="_blank" rel="noopener noreferrer">
            The Yard Fitness AZ
          </a>
        </p>
      </footer>
    </main>
  );
}
