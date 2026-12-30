import React from 'react';
import { referenceTitle } from '../data/references';

export default function ReferenceList({ entries, lang, compact = false }) {

  return (
    <ul className={compact ? 'editorial-list recognition-grid' : 'editorial-list'}>
      {entries.map((reference) => (
        <li key={reference.id} className="editorial-row" id={compact ? undefined : reference.id}>
          <div className="row-meta">
            <span>{reference.organization}</span>
            {reference.date && <time dateTime={reference.date}>{formatDate(reference.date, lang)}</time>}
          </div>
          <h3>
            <a href={reference.url} hrefLang={reference.language} target="_blank" rel="noreferrer" className="link-u"
              data-analytics="external_reference_click" data-reference-name={referenceTitle(reference, 'en')}>
              <span lang={typeof reference.title === 'string' ? reference.language : undefined}>{referenceTitle(reference, lang)}</span>
              {' '}<span className="muted" aria-hidden="true">↗</span>
            </a>
          </h3>
          <p>{reference.description[lang]}</p>
        </li>
      ))}
    </ul>
  );
}

function formatDate(date, lang) {
  if (date.length === 4) return date;
  const locale = lang === 'es' ? 'es-AR' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC', month: 'short', year: 'numeric', ...(date.length === 10 && { day: 'numeric' }),
  }).format(new Date(date));
}
