import React from "react";
import { Terminal, Youtube, Mail } from "lucide-react";
import { SOCIAL } from "../../data/site";
import { useLanguage } from "../../i18n/LanguageContext";

const CTA = () => {
  const { t } = useLanguage();
  return (
    <div className="cta-card">
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, var(--accent), transparent)" }} />
      <h3 style={{ fontSize: 24, fontWeight: 700, color: "var(--fg)", margin: "0 0 12px", fontFamily: "'JetBrains Mono', monospace" }}>
        {t('home.cta.title')}
      </h3>
      <p style={{ color: "var(--fg-dim)", fontSize: 14, maxWidth: 600, margin: "0 auto 32px" }}>
        {t('home.cta.desc')}
      </p>
      <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <a href={SOCIAL.youtube} target="_blank" rel="noreferrer" className="link-u focus-ring" style={{ fontSize: 14, color: "var(--accent)", border: "1px solid var(--accent)", padding: "12px 24px", borderRadius: 4, textDecoration: "none", background: "rgba(163, 230, 53, 0.06)", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
          <Youtube size={16} /> {t('home.cta.subscribe')}
        </a>
        <a href="/projects" className="link-u focus-ring" style={{ fontSize: 14, color: "var(--fg)", border: "1px solid var(--border)", padding: "12px 24px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
          <Terminal size={16} /> {t('home.cta.projects')}
        </a>
        <a href="/contact" className="link-u focus-ring" style={{ fontSize: 14, color: "var(--fg)", border: "1px solid var(--border)", padding: "12px 24px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
          <Mail size={16} /> {t('home.cta.contact')}
        </a>
      </div>
    </div>
  );
};

export default CTA;
