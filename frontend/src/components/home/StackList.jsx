import React from "react";
import { STACK } from "../../data/site";
import { useLanguage } from "../../i18n/LanguageContext";

// The stack as `ls` prints a directory: a total, then names down columns.
const StackList = () => {
  const { t } = useLanguage();
  return (
    <div className="side-block">
      <h3 className="section-h">
        <span aria-hidden="true" style={{ color: "var(--accent)" }}>$</span>
        <span>{t('home.techStack')}</span>
      </h3>
      <div className="stack-total" aria-hidden="true">total {STACK.length}</div>
      <ul className="stack-ls">
        {STACK.map((tech) => <li key={tech}>{tech}</li>)}
      </ul>
    </div>
  );
};

export default StackList;
