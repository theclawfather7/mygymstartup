"use client";
import { useState, useEffect } from "react";

export default function EmailPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("popup_dismissed")) return;
    const timer = setTimeout(() => setVisible(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    sessionStorage.setItem("popup_dismissed", "1");
    setVisible(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
    sessionStorage.setItem("popup_dismissed", "1");
    setTimeout(() => setVisible(false), 2500);
  };

  if (!visible) return null;

  return (
    <>
      <div onClick={dismiss} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 100, backdropFilter: "blur(4px)" }} />
      <div style={{
        position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        zIndex: 101, background: "#fff", borderRadius: "14px", padding: "2.5rem 2.25rem",
        maxWidth: "400px", width: "calc(100% - 2rem)", boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
        fontFamily: "Inter, sans-serif"
      }}>
        <button onClick={dismiss} style={{ position: "absolute", top: "1.125rem", right: "1.25rem", background: "none", border: "none", color: "#bbb", fontSize: "1.125rem", cursor: "pointer", lineHeight: 1 }}>✕</button>

        {submitted ? (
          <div style={{ textAlign: "center", padding: "1rem 0" }}>
            <div style={{ fontSize: "2rem", marginBottom: "0.875rem" }}>✓</div>
            <h3 style={{ fontWeight: 700, fontSize: "1.25rem", color: "#0f0f0f", marginBottom: "0.5rem" }}>You&apos;re in.</h3>
            <p style={{ color: "#888", fontSize: "0.9375rem" }}>Your <strong style={{ color: "#e87722" }}>10% off</strong> code is on its way.</p>
          </div>
        ) : (
          <>
            <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.12em", color: "#999", textTransform: "uppercase", marginBottom: "0.875rem" }}>Before you go</p>
            <h3 style={{ fontWeight: 800, fontSize: "1.5rem", color: "#0f0f0f", lineHeight: 1.2, letterSpacing: "-0.02em", marginBottom: "0.75rem" }}>
              Get 10% off your enrollment
            </h3>
            <p style={{ color: "#777", fontSize: "0.9375rem", lineHeight: 1.7, marginBottom: "1.75rem" }}>
              Enter your email and we&apos;ll send you a discount code plus the free Gym Startup Checklist.
            </p>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{ background: "#f7f7f7", border: "1px solid #e8e8e8", borderRadius: "8px", padding: "0.875rem 1.125rem", color: "#0f0f0f", fontSize: "1rem", outline: "none", width: "100%" }}
              />
              <button type="submit" disabled={loading}
                style={{ background: "#0f0f0f", color: "#fff", fontWeight: 700, padding: "0.9rem", borderRadius: "8px", fontSize: "0.9375rem", cursor: "pointer", opacity: loading ? 0.6 : 1, border: "none" }}>
                {loading ? "Sending…" : "Claim 10% off"}
              </button>
            </form>
            <button onClick={dismiss} style={{ background: "none", border: "none", color: "#bbb", fontSize: "0.8125rem", marginTop: "1rem", cursor: "pointer", display: "block", width: "100%", textAlign: "center" }}>
              No thanks
            </button>
          </>
        )}
      </div>
    </>
  );
}
