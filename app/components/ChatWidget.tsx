"use client";
import { useState, useRef, useEffect } from "react";

type Message = { role: "user" | "assistant"; content: string };

const SYSTEM_PROMPT = `You are a helpful assistant for MyGym Startup, a course created by Julian Brown and David Reuter — two gym owners with 30+ years of combined experience who have run The Yard Fitness in Gilbert, AZ since 2010.

Answer questions about the course, the instructors, pricing, and what students will learn. Be friendly, concise, and knowledgeable. Here are the key facts:

- Course price: $197 (one-time, lifetime access)
- 7 modules covering: trainer foundations, training philosophy, business models, startup costs, overhead/finances, client acquisition, supplement promotion
- Built by Julian Brown (2021 AAU Mr. Universe, pro natural bodybuilder, former D1 baseball player, 15+ years training) and David Reuter (former D1 wrestler, HS wrestling coach, competitive bodybuilder, 15+ years experience)
- Course takes a few hours to complete, self-paced
- No certification required to enroll, but certifications help with liability insurance
- Students learn: finding the right location, limiting overhead, buying equipment used, renting space to other trainers, insurance basics, client acquisition strategies, pricing
- A free Gym Startup Checklist is included with enrollment
- Access is delivered via a private course portal after purchase

Keep responses short — 2-4 sentences max. If someone asks to enroll, direct them to scroll down to the enrollment section.`;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hey! 👋 I'm here to answer any questions about the MyGym Startup course. What would you like to know?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg], system: SYSTEM_PROMPT }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I'm having trouble connecting. Try again in a moment." }]);
    }
    setLoading(false);
  };

  return (
    <>
      {/* Chat window */}
      {open && (
        <div style={{
          position: "fixed", bottom: "90px", left: "1.25rem", zIndex: 200,
          width: "320px", background: "#fff", borderRadius: "14px",
          boxShadow: "0 8px 40px rgba(0,0,0,0.18)", overflow: "hidden",
          display: "flex", flexDirection: "column", fontFamily: "Inter, sans-serif"
        }}>
          {/* Header */}
          <div style={{ background: "#0f0f0f", padding: "1rem 1.25rem", display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#e87722", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.125rem" }}>💪</div>
            <div>
              <p style={{ color: "#fff", fontWeight: 700, fontSize: "0.9375rem", margin: 0 }}>MyGym Startup</p>
              <p style={{ color: "#4ade80", fontSize: "0.75rem", margin: 0 }}>● We are online!</p>
            </div>
            <button onClick={() => setOpen(false)} style={{ marginLeft: "auto", background: "none", border: "none", color: "#888", fontSize: "1.125rem", cursor: "pointer" }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex: 1, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem", maxHeight: "300px", background: "#f9f9f9" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  maxWidth: "80%", padding: "0.625rem 0.875rem", borderRadius: m.role === "user" ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                  background: m.role === "user" ? "#0f0f0f" : "#fff",
                  color: m.role === "user" ? "#fff" : "#222",
                  fontSize: "0.875rem", lineHeight: 1.6,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.08)"
                }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: "flex", justifyContent: "flex-start" }}>
                <div style={{ background: "#fff", padding: "0.625rem 0.875rem", borderRadius: "12px 12px 12px 2px", fontSize: "0.875rem", color: "#999", boxShadow: "0 1px 4px rgba(0,0,0,0.08)" }}>
                  Typing…
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div style={{ padding: "0.75rem", borderTop: "1px solid #ebebeb", display: "flex", gap: "0.5rem", background: "#fff" }}>
            <input
              value={input} onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask a question…"
              style={{ flex: 1, border: "1px solid #e0e0e0", borderRadius: "8px", padding: "0.625rem 0.875rem", fontSize: "0.875rem", outline: "none", color: "#0f0f0f", background: "#f7f7f7" }}
            />
            <button onClick={send} disabled={loading}
              style={{ background: "#e87722", color: "#fff", border: "none", borderRadius: "8px", padding: "0.625rem 1rem", fontWeight: 700, fontSize: "0.875rem", cursor: "pointer", opacity: loading ? 0.6 : 1 }}>
              →
            </button>
          </div>
        </div>
      )}

      {/* Launcher bubble */}
      <button onClick={() => setOpen(!open)} style={{
        position: "fixed", bottom: "1.25rem", left: "1.25rem", zIndex: 200,
        background: "#0f0f0f", border: "none", borderRadius: "50px",
        padding: "0.625rem 1.125rem 0.625rem 0.625rem",
        display: "flex", alignItems: "center", gap: "0.625rem",
        boxShadow: "0 4px 20px rgba(0,0,0,0.25)", cursor: "pointer"
      }}>
        <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "#e87722", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.25rem", border: "2px solid #fff" }}>
          💪
        </div>
        <div style={{ textAlign: "left" }}>
          <p style={{ color: "#fff", fontWeight: 700, fontSize: "0.875rem", margin: 0, lineHeight: 1.2 }}>Chat</p>
          <p style={{ color: "#4ade80", fontSize: "0.7rem", margin: 0 }}>● We are online!</p>
        </div>
      </button>
    </>
  );
}
