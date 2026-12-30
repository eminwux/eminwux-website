import React from 'react';
import { milestones } from '../data/editorial';
import { useLanguage } from '../i18n/LanguageContext';

export default function Milestones({ selected = false }) {
  const { lang, link } = useLanguage();
  const entries = selected ? milestones.filter(({ year }) => [2007, 2024, 2026].includes(year)) : milestones;

  return (
    <ol className={selected ? 'milestone-list milestone-selected' : 'milestone-list'}>
      {entries.map((milestone) => {
        const label = selected ? (milestone.homepage?.[lang] ?? milestone[lang]) : milestone[lang];
        return (
          <li key={milestone.en}>
            <time dateTime={String(milestone.year)}>{milestone.year}</time>
            {milestone.href ? (
              <a className="link-u" href={milestone.href.startsWith('/') ? link(milestone.href) : milestone.href}
                data-analytics={milestone.analytics}>{label}</a>
            ) : <span>{label}</span>}
          </li>
        );
      })}
    </ol>
  );
}
