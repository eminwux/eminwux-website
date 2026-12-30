import React from 'react';
import { publicationKinds, referenceTitle } from '../data/references';
import { localizedPath } from '../i18n/routes';
import { en, es } from '../i18n/translations';

export default function ReferenceList({ entries, lang, compact = false }) {
  const copy = (lang === 'es' ? es : en).research;

  return (
    <ul className={compact ? 'editorial-list recognition-grid' : 'editorial-list'}>
      {entries.map((reference) => (
        <li key={reference.id} className="editorial-row" id={compact ? undefined : reference.id}>
          <div className="row-meta">
            {reference.kind && <span>{publicationKinds[reference.kind][lang]}</span>}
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
          {reference.kind === 'thesis' && (
            <a className="editorial-action link-u" href={localizedPath(reference.path, lang)} data-analytics="publication_click">
              {copy.overview} · {reference.acronym} <span aria-hidden="true">↗</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}

export function formatDate(date, lang) {
  if (date.length === 4) return date;
  const locale = lang === 'es' ? 'es-AR' : 'en-US';
  return new Intl.DateTimeFormat(locale, {
    timeZone: 'UTC', month: 'short', year: 'numeric', ...(date.length === 10 && { day: 'numeric' }),
  }).format(new Date(date));
}
