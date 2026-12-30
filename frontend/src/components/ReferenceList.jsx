import React from 'react';
import { publicationKinds, referenceTitle } from '../data/references';
import { localizedPath } from '../i18n/routes';
import { en, es } from '../i18n/translations';

function ReferenceLink({ reference, url, language = reference.language, children }) {
  return (
    <a href={url} hrefLang={language} target="_blank" rel="noreferrer" className="link-u"
      data-analytics="external_reference_click" data-reference-name={referenceTitle(reference, 'en')}>
      {children} <span className="muted" aria-hidden="true">↗</span>
    </a>
  );
}

export default function ReferenceList({ entries, lang, compact = false, showRelated = false }) {
  const copy = (lang === 'es' ? es : en).research;

  return (
    <ul className={compact ? 'editorial-list recognition-grid' : 'editorial-list'}>
      {entries.map((reference) => (
        <li key={reference.id} className="editorial-row" id={compact ? undefined : reference.id}>
          <div className="row-meta">
            {reference.kind && <span>{publicationKinds[reference.kind][lang]}</span>}
            <span>{reference.organization}</span>
            {reference.kind === 'article' && reference.author && <span>{reference.author}</span>}
            {reference.issueNumber && (
              <span>{lang === 'es' ? 'N.º' : 'Issue'} {reference.issueNumber} · pp. {reference.pagination}</span>
            )}
            {reference.date && <time dateTime={reference.date}>{formatDate(reference.date, lang)}</time>}
          </div>
          <h3 lang={typeof reference.title === 'string' ? reference.language : undefined}>
            {reference.url ? (
              <ReferenceLink reference={reference} url={reference.url}>{referenceTitle(reference, lang)}</ReferenceLink>
            ) : referenceTitle(reference, lang)}
          </h3>
          <p>{reference.description[lang]}</p>
          {reference.links && (
            <ul className="topic-tags mt-2" aria-label={lang === 'es' ? 'Enlaces relacionados' : 'Related links'}>
              {reference.links.map(({ label, url, language }) => (
                <li key={url} className="editorial-action">
                  <ReferenceLink reference={reference} url={url} language={language}>{typeof label === 'string' ? label : label[lang]}</ReferenceLink>
                </li>
              ))}
            </ul>
          )}
          {showRelated && reference.relatedLinks && (
            <ul className="topic-tags mt-2">
              {reference.relatedLinks.map(({ label, path, localized = true }) => (
                <li key={path} className="editorial-action">
                  <a href={localized ? localizedPath(path, lang) : path} className="link-u">
                    {typeof label === 'string' ? label : label[lang]} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          )}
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
