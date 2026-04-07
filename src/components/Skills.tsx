"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData } from "@/lib/data";

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const categories = ["Core", "Frontend", "Backend", "Tools"];

  return (
    <section
      id="skills"
      ref={sectionRef}
      style={{ padding: "120px 24px", position: "relative" }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "64px" }}>
          <div className="section-label" style={{ marginBottom: "16px" }}>
            habilidades
          </div>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Meu toolkit
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "60px",
          }}
          className="skills-grid"
        >
          {/* Skill bars */}
          <div>
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {portfolioData.skills.map((skill) => (
                <div key={skill.name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "8px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 500,
                        fontSize: "0.95rem",
                      }}
                    >
                      {skill.name}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.72rem",
                        color: "var(--color-muted)",
                      }}
                    >
                      {Math.round(skill.level * 100)}%
                    </span>
                  </div>
                  <div className="skill-bar-bg">
                    <div
                      className={`skill-bar-fill ${visible ? "active" : ""}`}
                      style={{
                        width: `${skill.level * 100}%`,
                        transitionDelay: `${portfolioData.skills.indexOf(skill) * 80}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Category cards */}
          <div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                marginBottom: "40px",
              }}
            >
              {categories.map((cat, i) => {
                const catSkills = portfolioData.skills.filter(
                  (s) => s.category === cat
                );
                const colors = ["#6c63ff", "#ff6584", "#43e97b", "#ffd93d"];
                return (
                  <div
                    key={cat}
                    style={{
                      background: "var(--color-card)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "12px",
                      padding: "20px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.65rem",
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: colors[i],
                        marginBottom: "12px",
                      }}
                    >
                      {cat}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {catSkills.map((s) => (
                        <span
                          key={s.name}
                          style={{
                            fontFamily: "var(--font-mono)",
                            fontSize: "0.72rem",
                            color: "var(--color-muted)",
                            background: "var(--color-surface)",
                            border: "1px solid var(--color-border)",
                            borderRadius: "4px",
                            padding: "2px 8px",
                          }}
                        >
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stack tags */}
            <div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  marginBottom: "16px",
                }}
              >
                Stack completa
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {portfolioData.stack.map((tech) => (
                  <span key={tech} className="tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
