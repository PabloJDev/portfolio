import { portfolioData } from "@/lib/data";

export default function Projects() {
  const featured = portfolioData.projects.filter((p) => p.featured);
  const others = portfolioData.projects.filter((p) => !p.featured);

  return (
    <section
      id="projetos"
      style={{
        padding: "120px 24px",
        background: "var(--color-surface)",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "64px" }}>
          <div className="section-label" style={{ marginBottom: "16px" }}>
            projetos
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
            O que eu construí
          </h2>
        </div>

        {/* Featured project */}
        {featured.map((project) => (
          <div
            key={project.id}
            className="card-hover"
            style={{
              background: "var(--color-card)",
              border: "1px solid var(--color-border)",
              borderRadius: "16px",
              padding: "48px",
              marginBottom: "32px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Accent glow */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "3px",
                background: `linear-gradient(90deg, ${project.accent}, transparent)`,
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "20px",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: project.accent,
                    marginBottom: "8px",
                  }}
                >
                  ★ Projeto em destaque
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {project.title}
                </h3>
              </div>
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "rgba(67, 233, 123, 0.1)",
                  color: "#43e97b",
                  border: "1px solid rgba(67, 233, 123, 0.2)",
                }}
              >
                {project.status}
              </span>
            </div>

            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.8,
                color: "var(--color-muted)",
                maxWidth: "600px",
                marginBottom: "28px",
              }}
            >
              {project.description}
            </p>

            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginBottom: "32px",
              }}
            >
              {project.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ display: "inline-block", textDecoration: "none" }}
            >
              Ver no GitHub ↗
            </a>
          </div>
        ))}

        {/* Other projects grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "24px",
          }}
          className="projects-grid"
        >
          {others.map((project) => (
            <div
              key={project.id}
              className="card-hover"
              style={{
                background: "var(--color-card)",
                border: "1px solid var(--color-border)",
                borderRadius: "12px",
                padding: "32px",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background: `linear-gradient(90deg, ${project.accent}, transparent)`,
                }}
              />

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                  alignItems: "center",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "1.2rem",
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {project.title}
                </h3>
                <span
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.65rem",
                    padding: "3px 10px",
                    borderRadius: "999px",
                    background: "rgba(108, 99, 255, 0.1)",
                    color: "var(--color-accent)",
                    border: "1px solid rgba(108, 99, 255, 0.2)",
                  }}
                >
                  {project.status}
                </span>
              </div>

              <p
                style={{
                  fontSize: "0.9rem",
                  lineHeight: 1.8,
                  color: "var(--color-muted)",
                  marginBottom: "24px",
                }}
              >
                {project.description}
              </p>

              <div
                style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "24px" }}
              >
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  color: project.accent,
                  textDecoration: "none",
                  letterSpacing: "0.05em",
                  transition: "opacity 0.2s",
                }}
              >
                GitHub ↗
              </a>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
