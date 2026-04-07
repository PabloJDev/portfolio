import { portfolioData } from "@/lib/data";

export default function About() {
  return (
    <section
      id="sobre"
      style={{
        padding: "120px 24px",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "80px",
            alignItems: "center",
          }}
          className="about-grid"
        >
          {/* Left */}
          <div>
            <div className="section-label" style={{ marginBottom: "20px" }}>
              sobre mim
            </div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                lineHeight: 1.1,
                marginBottom: "24px",
              }}
            >
              Código com{" "}
              <span className="gradient-text">propósito.</span>
            </h2>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "var(--color-muted)",
                marginBottom: "20px",
              }}
            >
              Sou estudante de Análise e Desenvolvimento de Sistemas na Uninassau e aprendo melhor entendendo o{" "}
              <em>porquê</em> por trás das coisas, não apenas o como. Isso me
              levou a construir projetos reais ao invés de seguir tutoriais
              passivamente.
            </p>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "var(--color-muted)",
                marginBottom: "36px",
              }}
            >
              Fora do código, sou curioso por design, arquitetura de sistemas e
              o que faz uma interface ser genuinamente boa, não só bonita.
            </p>

            {/* Info grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              {[
                { label: "Localização", value: portfolioData.location },
                { label: "Formação", value: "Análise e Desenvolvimento de Sistemas — Uninassau" },
                { label: "Foco atual", value: "Frontend + Estágio" },
                { label: "Email", value: portfolioData.email },
              ].map((item) => (
                <div key={item.label}>
                  <div
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.65rem",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--color-accent)",
                      marginBottom: "4px",
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--color-text)",
                    }}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — visual block */}
          <div style={{ position: "relative" }}>
            {/* Main card */}
            <div
              style={{
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "16px",
                padding: "36px",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Terminal header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "24px",
                }}
              >
                {["#ff6584", "#ffd93d", "#43e97b"].map((color) => (
                  <div
                    key={color}
                    style={{
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: color,
                    }}
                  />
                ))}
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.7rem",
                    color: "var(--color-muted)",
                    marginLeft: "8px",
                  }}
                >
                  pablo.config.ts
                </span>
              </div>

              {/* Code content */}
              <pre
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                  lineHeight: 1.8,
                  margin: 0,
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-word",
                }}
              >
                <span style={{ color: "var(--color-muted)" }}>{"// dev.config\n"}</span>
                <span style={{ color: "#6c63ff" }}>{"const "}</span>
                <span style={{ color: "#43e97b" }}>{"pablo"}</span>
                <span style={{ color: "var(--color-text)" }}>{" = {\n"}</span>
                <span style={{ color: "var(--color-muted)" }}>{"  "}</span>
                <span style={{ color: "#ff6584" }}>{"stack"}</span>
                <span style={{ color: "var(--color-text)" }}>{": ["}</span>
                <span style={{ color: "#ffd93d" }}>{"'React'"}</span>
                <span style={{ color: "var(--color-text)" }}>{", "}</span>
                <span style={{ color: "#ffd93d" }}>{"'Next'"}</span>
                <span style={{ color: "var(--color-text)" }}>{", "}</span>
                <span style={{ color: "#ffd93d" }}>{"'TS'"}</span>
                <span style={{ color: "var(--color-text)" }}>{"],\n"}</span>
                <span style={{ color: "var(--color-muted)" }}>{"  "}</span>
                <span style={{ color: "#ff6584" }}>{"aberto"}</span>
                <span style={{ color: "var(--color-text)" }}>{": "}</span>
                <span style={{ color: "#6c63ff" }}>{"true"}</span>
                <span style={{ color: "var(--color-text)" }}>{",\n"}</span>
                <span style={{ color: "var(--color-muted)" }}>{"  "}</span>
                <span style={{ color: "#ff6584" }}>{"aprende"}</span>
                <span style={{ color: "var(--color-text)" }}>{": "}</span>
                <span style={{ color: "#ffd93d" }}>{"'fazendo'"}</span>
                <span style={{ color: "var(--color-text)" }}>{",\n"}</span>
                <span style={{ color: "var(--color-muted)" }}>{"  "}</span>
                <span style={{ color: "#ff6584" }}>{"disponível"}</span>
                <span style={{ color: "var(--color-text)" }}>{": "}</span>
                <span style={{ color: "#6c63ff" }}>{"true"}</span>
                <span style={{ color: "var(--color-text)" }}>{"\n};"}</span>
              </pre>
            </div>

            {/* Decorative card behind */}
            <div
              style={{
                position: "absolute",
                top: "20px",
                right: "-20px",
                bottom: "-20px",
                left: "20px",
                background: "rgba(108, 99, 255, 0.06)",
                border: "1px solid rgba(108, 99, 255, 0.15)",
                borderRadius: "16px",
                zIndex: 0,
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
        }
      `}</style>
    </section>
  );
}
