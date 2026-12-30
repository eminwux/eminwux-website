import React from 'react';
import { publicationKinds, referenceTitle } from '../data/references';
import { localizedPath } from '../i18n/routes';

export default function PublicationList({ entries, lang }) {
  return (
    <ul className="editorial-list publication-grid">
      {entries.map((work) => (
        <li key={work.id} className="editorial-row">
          <div className="row-meta">
            {work.kind && <span>{publicationKinds[work.kind][lang]}</span>}
            <span>{work.organization}</span>
            {work.kind === 'article' && work.author && <span>{work.author}</span>}
            {work.date && <time dateTime={work.date}>{work.date.slice(0, 4)}</time>}
          </div>
          <h3>
            <a href={work.path ? localizedPath(work.path, lang) : work.url ?? work.links?.find((link) => link.language === lang)?.url}
              hrefLang={work.path ? undefined : work.language} className="link-u" data-analytics="publication_click">
              <span lang={typeof work.title === 'string' ? work.language : undefined}>{referenceTitle(work, lang)}</span>
              {' '}<span aria-hidden="true">↗</span>
            </a>
          </h3>
          <p>{work.description[lang]}</p>
        </li>
      ))}
    </ul>
  );
}
