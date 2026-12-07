import React from "react";
import { ArrowRight, MessagesSquare, Users } from "lucide-react";
import { COMMUNITY } from "../../data/site";
import { HOME } from "../../constants/testIds";
import { useLanguage } from "../../i18n/LanguageContext";

const Community = () => {
  const { t } = useLanguage();
  return (
    <div className="side-block" data-testid={HOME.communityHighlight}>
      <h3 className="section-h">
        <span aria-hidden="true" style={{ color: "var(--accent)" }}>$</span>
        <span>{t('home.community.heading')}</span>
      </h3>
      <div className="card-term community-card">
        <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
          <div
            aria-hidden="true"
            style={{ width: 48, height: 48, border: "1px solid var(--accent)", borderRadius: 5, display: "grid", placeItems: "center", color: "var(--accent)", background: "rgba(163, 230, 53, 0.06)", boxShadow: "0 0 18px var(--accent-glow)", flexShrink: 0 }}
          >
            <Users size={23} />
          </div>
          <div>
            <h4 style={{ color: "var(--fg)", fontSize: "clamp(19px, 2.2vw, 24px)", lineHeight: 1.25, margin: "0 0 12px", fontFamily: "'JetBrains Mono', monospace" }}>
              {t('home.community.title')}
            </h4>
            <p style={{ color: "var(--fg-dim)", fontSize: 14, lineHeight: 1.8, margin: 0, fontFamily: "'IBM Plex Mono', monospace" }}>
              {t('home.community.desc')}
            </p>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
          <a
            href={COMMUNITY.discord}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`${HOME.communityDiscord}-home`}
            className="focus-ring"
            aria-label={`${t('home.community.join')} (${t('community.externalNote')})`}
            style={{ fontSize: 14, color: "var(--bg)", background: "var(--accent)", border: "1px solid var(--accent)", padding: "11px 18px", borderRadius: 4, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700 }}
          >
            <MessagesSquare size={16} aria-hidden="true" /> {t('home.community.join')}
          </a>
          <a href="/community" className="link-u focus-ring" style={{ fontSize: 13, color: "var(--fg)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7, padding: "11px 4px" }}>
            {t('home.community.learnMore')} <ArrowRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Community;
