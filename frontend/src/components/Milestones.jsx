import React from 'react';
import { book, milestones } from '../data/editorial';
import { useLanguage } from '../i18n/LanguageContext';

export default function Milestones({ selected = false }) {
  const { lang, link } = useLanguage();
  const entries = selected ? milestones.filter(({ year }) => [2007, 2021, 2024, 2026].includes(year)) : milestones;

  return (
    <ol className={selected ? 'milestone-list milestone-selected' : 'milestone-list'}>
      {entries.map((milestone) => (
        <li key={milestone.en}>
          <time dateTime={String(milestone.year)}>{milestone.year}</time>
          {milestone.href ? (
            <a className="link-u" href={milestone.href.startsWith('/') ? link(milestone.href) : milestone.href}
              data-analytics={milestone.href === book.path ? 'publication_click' : undefined}>{milestone[lang]}</a>
          ) : <span>{milestone[lang]}</span>}
        </li>
      ))}
    </ol>
  );
}
