import React from "react";
import { useLanguage } from "../../i18n/LanguageContext";

const AboutSnippet = () => {
  const { t } = useLanguage();
  const bio = t('bio');
  return (
    <div className="side-block">
      <h3 className="section-h">
        <span aria-hidden="true" style={{ color: "var(--accent)" }}>$</span>
        <span>{t('nav.about')} · cat ~/emiliano.md</span>
      </h3>
      {(Array.isArray(bio) ? bio : [bio]).map((p, i) => (
        <p key={i} className="side-prose">{p}</p>
      ))}
    </div>
  );
};

export default AboutSnippet;
