"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { modules } from "../content";

export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  const slug = params?.slug as string;
  const mod = modules.find((m) => m.slug === slug);
  const modIndex = modules.findIndex((m) => m.slug === slug);
  const prevMod = modIndex > 0 ? modules[modIndex - 1] : null;
  const nextMod = modIndex < modules.length - 1 ? modules[modIndex + 1] : null;

  const R = "#cc0000";

  useEffect(() => {
    if (sessionStorage.getItem("course_access") !== "1") {
      router.push("/course");
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked || !mod) return null;

  return (
    <main style={{ minHeight: "100vh", background: "#0a0a0a", fontFamily: "Inter, sans-serif", color: "#f0f0f0" }}>
      {/* Header */}
      <div style={{ background: "#111", borderBottom: `2px solid ${R}`, padding: "1.125rem 2rem", display: "flex", justifyContent: "space-between", alignItems: "center", position: "sticky", top: 0, zIndex: 10 }}>
        <Link href="/course" style={{ color: "#555", fontSize: "0.875rem", textDecoration: "none", fontWeight: 600 }}>
          ← All Modules
        </Link>
        <span style={{ fontWeight: 900, fontSize: "1rem" }}>MY<span style={{ color: R }}>GYM</span> STARTUP</span>
      </div>

      <article style={{ maxWidth: "44rem", margin: "0 auto", padding: "4rem 2rem 6rem" }}>
        {/* Module header */}
        <div style={{ marginBottom: "3rem", paddingBottom: "2rem", borderBottom: "1px solid #1a1a1a" }}>
          <p style={{ color: R, fontWeight: 700, fontSize: "0.75rem", letterSpacing: "0.25em", textTransform: "uppercase", marginBottom: "0.75rem" }}>
            Module {mod.num}
          </p>
          <h1 style={{ fontWeight: 900, fontSize: "clamp(1.875rem, 5vw, 2.75rem)", lineHeight: 1.1, marginBottom: "1.25rem", letterSpacing: "-0.02em" }}>
            {mod.title}
          </h1>
          <p style={{ color: "#999", fontSize: "1.125rem", lineHeight: 1.8 }}>
            {mod.intro}
          </p>
        </div>

        {/* Lessons */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
          {mod.lessons.map((lesson, i) => (
            <section key={i}>
              <h2 style={{ fontWeight: 800, fontSize: "1.3125rem", color: "#fff", marginBottom: "1.25rem", paddingLeft: "1rem", borderLeft: `3px solid ${R}` }}>
                {lesson.title}
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                {lesson.body.map((para, j) => (
                  <p key={j} style={{ color: "#bbb", fontSize: "1.0625rem", lineHeight: 1.85 }}>
                    {para}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Navigation */}
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: "4rem", paddingTop: "2rem", borderTop: "1px solid #1a1a1a", gap: "1rem", flexWrap: "wrap" }}>
          {prevMod ? (
            <Link href={`/course/${prevMod.slug}`} style={{ textDecoration: "none", color: "#555", fontSize: "0.9375rem", fontWeight: 600, display: "flex", alignItems: "center", gap: "0.5rem" }}>
              ← {prevMod.title}
            </Link>
          ) : <div />}
          {nextMod ? (
            <Link href={`/course/${nextMod.slug}`} style={{ textDecoration: "none", background: R, color: "#fff", fontWeight: 700, padding: "0.75rem 1.5rem", borderRadius: "4px", fontSize: "0.9375rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              Next: {nextMod.title} →
            </Link>
          ) : (
            <Link href="/course" style={{ textDecoration: "none", background: R, color: "#fff", fontWeight: 700, padding: "0.75rem 1.5rem", borderRadius: "4px", fontSize: "0.9375rem" }}>
              ✓ Course Complete
            </Link>
          )}
        </div>
      </article>
    </main>
  );
}
