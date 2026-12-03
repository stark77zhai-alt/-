import { useState } from "react";
import { Link } from "wouter";
import { projects, type ProjectCategory } from "@/data/projects";
import Footer from "@/components/Footer";

const base = import.meta.env.BASE_URL;

export default function Home() {
  const [category, setCategory] = useState<ProjectCategory>("narrative");
  const visibleProjects = projects.filter((project) => project.category === category);

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Space Grotesk', system-ui, sans-serif", background: "#FFFFFF", color: "#282824" }}>

      {/* Nav */}
      <nav className="nav-bar" style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "28px 48px",
        zIndex: 50,
        background: "rgba(255,255,255,0.92)",
        backdropFilter: "blur(8px)",
        fontFamily: "'Space Grotesk', system-ui, sans-serif",
      }}>
        <span className="nav-logo" style={{ fontSize: "22px", fontWeight: 500, letterSpacing: "0.04em", color: "#282824" }}>
          ZHAI
        </span>
        <span className="nav-center">
          <span style={{ fontSize: "13px", fontWeight: 400, letterSpacing: "0.18em", textTransform: "uppercase", color: "#77756F", fontFamily: '"KaiTi", "楷体", "STKaiti", "AR PL UKai CN", serif' }}>Cinematographer</span>
          <span style={{ fontSize: "11px", fontWeight: 400, letterSpacing: "0.1em", color: "#77756F", fontFamily: '"Ma Shan Zheng", "KaiTi", "楷体", serif' }}>观察自然</span>
        </span>
        <div style={{ display: "flex", gap: "36px", fontFamily: '"KaiTi", "楷体", "STKaiti", "AR PL UKai CN", serif' }}>
          <Link href="/reel" style={{ fontSize: "15px", fontWeight: 400, letterSpacing: "0.12em", textTransform: "uppercase", color: "#77756F", textDecoration: "none", transition: "color 0.4s ease" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#282824"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#77756F"}>Reel</Link>
          <Link href="/about" style={{ fontSize: "15px", fontWeight: 400, letterSpacing: "0.12em", textTransform: "uppercase", color: "#77756F", textDecoration: "none", transition: "color 0.4s ease" }}
            onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#282824"}
            onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#77756F"}>About</Link>
        </div>
      </nav>

      {/* Mobile tagline — below nav */}
      <div className="nav-tagline-mobile" style={{ lineHeight: 1.5 }}>
        <span style={{ display: "block", fontSize: "9px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#77756F", fontFamily: '"KaiTi", "楷体", "STKaiti", "AR PL UKai CN", serif' }}>Cinematographer</span>
        <span style={{ display: "block", fontSize: "9px", letterSpacing: "0.1em", color: "#77756F", fontFamily: '"Ma Shan Zheng", "KaiTi", "楷体", serif' }}>观察自然</span>
      </div>

      <main className="works-main">
        <section className="works-category-section" aria-label="作品分类">
          <div className="works-category-bar" role="group" aria-label="选择作品分类">
            <span className="works-category-label">Browse by</span>
            <button
              type="button"
              className={`works-category-button${category === "narrative" ? " is-active" : ""}`}
              aria-pressed={category === "narrative"}
              onClick={() => setCategory("narrative")}
            >
              Narrative
            </button>
            <button
              type="button"
              className={`works-category-button${category === "commercial" ? " is-active" : ""}`}
              aria-pressed={category === "commercial"}
              onClick={() => setCategory("commercial")}
            >
              Commercial
            </button>
            <span className="works-category-note">Portfolio</span>
          </div>
        </section>

        <section className="works-results" aria-label={`${category} projects`}>
          <div className="works-results-heading">
            <h1>{category === "narrative" ? "Narrative" : "Commercial"}</h1>
          </div>
          {visibleProjects.length ? (
            <div className="works-list">
              {visibleProjects.map((project, index) => (
                <article className="work-entry" key={project.id}>
                  <Link
                    className="work-entry-link"
                    href={`/works/${project.id}`}
                    aria-label={`查看 ${project.title}，${project.year}`}
                  >
                    <div className="work-entry-copy">
                      <div className="work-entry-title">
                        <h2>{project.title} <span>({project.year})</span></h2>
                      </div>
                      <div className="work-entry-meta">
                        <span>{project.type}</span>
                        <span>{project.role}</span>
                        {project.format && <span>{project.format}</span>}
                        {project.duration && <span>{project.duration}</span>}
                      </div>
                    </div>
                    <div className="work-entry-image">
                      <img
                        src={`${base}${project.thumbnail}`}
                        alt={`${project.title} cinematography still`}
                        loading={index === 0 ? "eager" : "lazy"}
                        decoding="async"
                      />
                      <span className="work-entry-image-arrow" aria-hidden="true">↗</span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="works-empty-state" role="status">
              <span aria-hidden="true">—</span>
              <p>Commercial projects will be listed here.</p>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
