import { portfolioData } from "@/lib/data";

export default function Contact() {
  return (
    <section
      id="contato"
      style={{
        padding: "120px 24px 80px",
        background: "var(--color-surface)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Big decorative text */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "-40px",
          left: "50%",
          transform: "translateX(-50%)",
          fontFamily: "var(--font-display)",
          fontSize: "clamp(6rem, 15vw, 14rem)",
          fontWeight: 900,
          letterSpacing: "-0.05em",
          color: "transparent",
          WebkitTextStroke: "1px rgba(108, 99, 255, 0.08)",
          whiteSpace: "nowrap",
          userSelect: "none",
          pointerEvents: "none",
        }}
      >
        CONTATO
      </div>

      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
          position: "relative",
          zIndex: 1,
        }}
      >
        <div
          className="section-label"
          style={{ marginBottom: "20px", justifyContent: "center" }}
        >
          contato
        </div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginBottom: "20px",
          }}
        >
          Vamos construir
          <br />
          algo <span className="gradient-text">juntos?</span>
        </h2>

        <p
          style={{
            fontSize: "1.05rem",
            lineHeight: 1.8,
            color: "var(--color-muted)",
            maxWidth: "480px",
            margin: "0 auto 48px",
          }}
        >
          Estou buscando meu primeiro estágio em TI. Se você tem uma vaga ou
          quer apenas trocar uma ideia sobre tech, pode me chamar!
        </p>

        {/* Links */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "60px",
          }}
        >
          <a
            href={`mailto:${portfolioData.email}`}
            className="btn-primary"
            style={{ textDecoration: "none" }}
          >
            Enviar email →
          </a>
          <a
            href={portfolioData.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ textDecoration: "none" }}
          >
            LinkedIn ↗
          </a>
          <a
            href={portfolioData.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ textDecoration: "none" }}
          >
            GitHub ↗
          </a>
        </div>

        {/* Divider */}
        <div
          style={{
            width: "100%",
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, var(--color-border), transparent)",
            marginBottom: "32px",
          }}
        />

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "1rem",
              letterSpacing: "-0.02em",
            }}
          >
            Pablo Santos
            <span style={{ color: "var(--color-accent)" }}>.</span>
          </span>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "var(--color-muted)",
              letterSpacing: "0.05em",
            }}
          >
            © {new Date().getFullYear()} — Feito com Next.js + Tailwind CSS
          </span>
        </div>
      </div>
    </section>
  );
}
