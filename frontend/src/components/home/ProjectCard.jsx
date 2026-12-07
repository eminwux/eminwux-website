import React from "react";
import { Terminal, ExternalLink, Github } from "lucide-react";
import { useLanguage } from "../../i18n/LanguageContext";

const ProjectCard = ({ project }) => {
  const { t } = useLanguage();
  const tagline = t(`projects.${project.id}.tagline`);
  const bullets = t(`projects.${project.id}.bullets`);
  const description = t(`projects.${project.id}.description`);
  const displayTagline = (typeof tagline === 'string' && tagline !== `projects.${project.id}.tagline`) ? tagline : project.tagline;
  const displayDescription = (typeof description === 'string' && description !== `projects.${project.id}.description`) ? description : project.description;
  const displayBullets = Array.isArray(bullets) ? bullets : project.bullets;
  return (
    <div className="card-term">
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
        <Terminal size={16} style={{ color: "var(--accent)" }} />
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 20, fontWeight: 700, color: "var(--fg)" }}>{project.name}</span>
        <span className="tag" style={{ borderColor: "var(--accent)", color: "var(--accent)", marginLeft: "auto" }}>● {project.status}</span>
      </div>
      <div style={{ color: "var(--accent)", fontSize: 13, marginBottom: 12 }}>❯ {displayTagline}</div>
      <p style={{ color: "var(--fg-dim)", fontSize: 13, lineHeight: 1.7, margin: "0 0 14px", fontFamily: "'IBM Plex Mono', monospace" }}>
        {displayDescription}
      </p>
      <ul style={{ margin: "0 0 16px 0", padding: 0, listStyle: "none", display: "grid", gap: 6 }}>
        {displayBullets.map((b, i) => (
          <li key={i} style={{ color: "var(--fg-dim)", fontSize: 13, display: "flex", gap: 10 }}>
            <span style={{ color: "var(--accent)" }}>→</span><span>{b}</span>
          </li>
        ))}
      </ul>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
        {project.stack.slice(0, 4).map((s) => <span key={s} className="tag">{s}</span>)}
      </div>
      <div style={{ display: "flex", gap: 14, paddingTop: 14, borderTop: "1px dashed var(--border)" }}>
        <a href={project.url} target="_blank" rel="noreferrer" className="link-u" style={{ fontSize: 13, color: "var(--accent)", display: "inline-flex", alignItems: "center", gap: 6 }}>
          <ExternalLink size={13} /> {project.domain}
        </a>
        <a href={project.repo} target="_blank" rel="noreferrer" className="link-u" style={{ fontSize: 13, color: "var(--fg-dim)", display: "inline-flex", alignItems: "center", gap: 6 }}>
          <Github size={13} /> {t('projects.source')}
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;
