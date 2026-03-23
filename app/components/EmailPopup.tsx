"use client";
import { useState, useEffect } from "react";

export default function EmailPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const R = "#cc0000";

  useEffect(() => {
    // Don't show if already dismissed or subscribed this session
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
    // TODO: wire to email provider
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
    setLoading(false);
    sessionStorage.setItem("popup_dismissed", "1");
    setTimeout(() => setVisible(false), 2500);
  };

  if (!visible) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={dismiss}
        style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", zIndex: 100, backdropFilter: "blur(3px)" }}
      />

      {/* Modal */}
      <div style={{
        position: "fixed", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
        zIndex: 101, background: "#111", border: `2px solid ${R}`, borderRadius: "10px",
        padding: "2.5rem 2.25rem", maxWidth: "420px", width: "calc(100% - 2rem)",
        textAlign: "center", boxShadow: "0 0 60px rgba(204,0,0,0.25)"
      }}>
        {/* Close */}
        <button onClick={dismiss} style={{ position: "absolute", top: "1rem", right: "1.25rem", background: "none", border: "none", color: "#555", fontSize: "1.25rem", cursor: "pointer", lineHeight: 1 }}>
          ✕
        </button>

        {submitted ? (
          <>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🎉</div>
            <h3 style={{ fontWeight: 900, fontSize: "1.375rem", color: "#fff", marginBottom: "0.5rem" }}>You&apos;re in!</h3>
            <p style={{ color: "#999", fontSize: "1rem" }}>Check your email for your <span style={{ color: R, fontWeight: 700 }}>10% off</span> code.</p>
          </>
        ) : (
          <>
            <p style={{ color: R, fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
              Limited Offer
            </p>
            <h3 style={{ fontWeight: 900, fontSize: "1.625rem", color: "#fff", lineHeight: 1.2, marginBottom: "0.75rem" }}>
              Get <span style={{ color: R }}>10% Off</span><br />Your Enrollment
            </h3>
            <p style={{ color: "#999", fontSize: "1rem", lineHeight: 1.7, marginBottom: "1.75rem" }}>
              Drop your email and we&apos;ll send you a discount code plus the free Gym Startup Checklist.
            </p>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <input
                type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                style={{ background: "#1a1a1a", border: "1px solid #333", borderRadius: "4px", padding: "1rem 1.25rem", color: "#f0f0f0", fontSize: "1rem", outline: "none", width: "100%", boxSizing: "border-box" }}
              />
              <button type="submit" disabled={loading}
                style={{ background: R, color: "#fff", fontWeight: 900, padding: "1rem", borderRadius: "4px", fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.07em", cursor: "pointer", opacity: loading ? 0.65 : 1, border: "none" }}>
                {loading ? "Sending..." : "Claim My 10% Off"}
              </button>
            </form>
            <button onClick={dismiss} style={{ background: "none", border: "none", color: "#444", fontSize: "0.8125rem", marginTop: "1rem", cursor: "pointer" }}>
              No thanks, I&apos;ll pay full price
            </button>
          </>
        )}
      </div>
    </>
  );
}
