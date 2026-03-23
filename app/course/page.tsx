"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { modules } from "./content";

const COURSE_PASSWORD = "yardfit2024"; // Change after launch

export default function CoursePage() {
  const [unlocked, setUnlocked] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("course_access") === "1") setUnlocked(true);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.toLowerCase().trim() === COURSE_PASSWORD) {
      sessionStorage.setItem("course_access", "1");
      setUnlocked(true);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  const R = "#cc0000";

  if (!unlocked) {
    return (
      <main style={{ minHeight: "100vh", background: "#0a0a0a", display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Inter, sans-serif" }}>
        <div style={{ maxWidth: "380px", width: "100%", textAlign: "center" }}>
          <p style={{ color: R, fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Member Access
          </p>
          <h1 style={{ fontWeight: 900, fontSize: "2rem", color: "#fff", marginBottom: "0.5rem" }}>MyGym Startup</h1>
          <p style={{ color: "#666", fontSize: "1rem", marginBottom: "2rem" }}>Enter your access code to continue.</p>
          <form onSubmit={handleUnlock} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            <input
              type="password" value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="Access code"
              style={{ background: "#111", border: `1px solid ${error ? R : "#333"}`, borderRadius: "4px", padding: "1rem 1.25rem", color: "#f0f0f0", fontSize: "1rem", outline: "none", textAlign: "center", letterSpacing: "0.15em" }}
            />
            {error && <p style={{ color: R, fontSize: "0.875rem" }}>Incorrect code. Check your email.</p>}
            <button type="submit" style={{ background: R, color: "#fff", fontWeight: 800, padding: "1rem", borderRadius: "4px", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.07em", cursor: "pointer", border: "none" }}>
              Unlock Course
            </button>
          </form>
          <p style={{ color: "#333", fontSize: "0.8125rem", marginTop: "1.5rem" }}>
            Don&apos;t have access?{" "}
            <a href="/#enroll" style={{ color: "#555" }}>Enroll here →</a>
          </p>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "100vh", background: "#0a0a0a", fontFamily: "Inter, sans-serif", color: "#f0f0f0" }}>
      {/* Header */}
      <div style={{ background: "#111", borderBottom: `2px solid ${R}`, padding: "1.25rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 900, fontSize: "1.125rem" }}>MY<span style={{ color: R }}>GYM</span> STARTUP</span>
        <span style={{ color: "#444", fontSize: "0.875rem" }}>Course Portal</span>
      </div>

      <div style={{ maxWidth: "48rem", margin: "0 auto", padding: "4rem 2rem" }}>
        <p style={{ color: R, fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
          Welcome
        </p>
        <h1 style={{ fontWeight: 900, fontSize: "clamp(2rem, 5vw, 3rem)", marginBottom: "0.75rem", letterSpacing: "-0.02em" }}>
          From Trainer to Owner
        </h1>
        <p style={{ color: "#777", fontSize: "1.125rem", marginBottom: "3.5rem", lineHeight: 1.7 }}>
          Work through the modules in order. Each one builds on the last. Take notes — the content that matters most is the part you apply.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {modules.map((mod) => (
            <Link key={mod.slug} href={`/course/${mod.slug}`} style={{ textDecoration: "none" }}>
              <div style={{ background: "#111", border: "1px solid #1f1f1f", borderRadius: "8px", padding: "1.5rem 1.75rem", display: "flex", alignItems: "center", gap: "1.25rem", cursor: "pointer", transition: "border-color 0.15s" }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = R)}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#1f1f1f")}>
                <span style={{ color: R, fontWeight: 900, fontSize: "0.875rem", fontFamily: "monospace", minWidth: "2rem" }}>{mod.num}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: "1.0625rem", color: "#f0f0f0", margin: 0 }}>{mod.title}</p>
                  <p style={{ color: "#555", fontSize: "0.875rem", margin: "0.25rem 0 0", lineHeight: 1.5 }}>{mod.lessons.length} lessons</p>
                </div>
                <span style={{ color: "#333", fontSize: "1rem" }}>→</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
