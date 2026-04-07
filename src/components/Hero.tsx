"use client";

import { useEffect, useState } from "react";
import { portfolioData } from "@/lib/data";

const roles = [
  "Dev Frontend",
  "React Developer",
  "TypeScript Enthusiast",
  "UI Craftsman",
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const target = roles[roleIndex];
    let i = 0;
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      const typeNext = () => {
        if (i <= target.length) {
          setDisplayed(target.slice(0, i));
          i++;
          timeout = setTimeout(typeNext, 60);
        } else {
          timeout = setTimeout(() => setTyping(false), 1800);
        }
      };
      typeNext();
    } else {
      let j = target.length;
      const eraseNext = () => {
        if (j >= 0) {
          setDisplayed(target.slice(0, j));
          j--;
          timeout = setTimeout(eraseNext, 35);
        } else {
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTyping(true);
        }
      };
      eraseNext();
    }

    return () => clearTimeout(timeout);
  }, [roleIndex, typing]);

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        padding: "0 24px",
        overflow: "hidden",
      }}
    >
      {/* Grid lines decoration */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(rgba(108,99,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(108,99,255,0.04) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          width: "100%",
          paddingTop: "100px",
          paddingBottom: "80px",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Badge */}
        <div
          className="animate-fade-up opacity-0-start"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(108, 99, 255, 0.1)",
            border: "1px solid rgba(108, 99, 255, 0.3)",
            borderRadius: "999px",
            padding: "6px 16px",
            marginBottom: "32px",
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "#43e97b",
              boxShadow: "0 0 8px #43e97b",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              letterSpacing: "0.1em",
              color: "var(--color-accent)",
            }}
          >
            Disponível
          </span>
        </div>

        {/* Name */}
        <h1
          className="animate-fade-up opacity-0-start delay-100"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            marginBottom: "12px",
          }}
        >
          {portfolioData.name}
        </h1>

        {/* Animated role */}
        <div
          className="animate-fade-up opacity-0-start delay-200"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 4vw, 3rem)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            color: "var(--color-muted)",
            marginBottom: "28px",
            height: "clamp(2rem, 5vw, 3.5rem)",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span className="gradient-text">{displayed}</span>
          <span className="cursor-blink" />
        </div>

        {/* Bio */}
        <p
          className="animate-fade-up opacity-0-start delay-300"
          style={{
            maxWidth: "560px",
            fontSize: "1.05rem",
            lineHeight: 1.8,
            color: "var(--color-muted)",
            marginBottom: "40px",
          }}
        >
          {portfolioData.bio}
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-up opacity-0-start delay-400"
          style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
        >
          <a href="#projetos" className="btn-primary">
            Ver projetos →
          </a>
          <a href={portfolioData.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
            GitHub
          </a>
          <a href={portfolioData.linkedin} target="_blank" rel="noopener noreferrer" className="btn-outline">
            LinkedIn
          </a>
        </div>

        {/* Stats */}
        <div
          className="animate-fade-up opacity-0-start delay-500"
          style={{
            display: "flex",
            gap: "48px",
            marginTop: "72px",
            flexWrap: "wrap",
          }}
        >
          {[
            { number: "3+", label: "Projetos" },
            { number: "3º", label: "Semestre ADS" },
            { number: "5+", label: "Tecnologias" },
          ].map((stat) => (
            <div key={stat.label}>
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2.2rem",
                  fontWeight: 800,
                  letterSpacing: "-0.03em",
                  color: "var(--color-text)",
                }}
              >
                {stat.number}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "var(--color-muted)",
                  marginTop: "2px",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
        <div
          style={{
            width: "1px",
            height: "40px",
            background:
              "linear-gradient(to bottom, var(--color-muted), transparent)",
          }}
        />
    </section>
  );
}
