import React from 'react';
import { PROJECTS } from '../data/site';
import { HOME } from '../constants/testIds';
import { useLanguage } from '../i18n/LanguageContext';

export default function Projects({ compact = false }) {
  const { lang } = useLanguage();
  const Heading = compact ? 'h3' : 'h2';

  return (
    <div data-testid={HOME.projects} className={compact ? 'project-grid' : 'project-details'}>
      {PROJECTS.filter((project) => !project.secondary).map((project) => {
        const copy = project[lang];
        const name = compact ? (project.compactName ?? project.name) : project.name;
        return (
          <article id={project.id} key={project.id} className="project-entry"
            data-testid={project.id === 'kukeon' ? HOME.projectKukeon : HOME.projectSbsh}>
            <div className="project-copy">
              <p className="project-name"><span aria-hidden="true">~/</span>{name}</p>
              <Heading>{copy.tagline}</Heading>
              <p>{copy.description}</p>
              {!compact && (
                <>
                  <ul className="project-bullets">
                    {copy.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                  <ul className="topic-tags">
                    {project.stack.map((technology) => <li className="tag" key={technology}>{technology}</li>)}
                  </ul>
                </>
              )}
              <div className="inline-actions">
                <a href={project.url} target="_blank" rel="noreferrer" className="terminal-button"
                  data-analytics="project_website_click" data-project-name={project.name}>
                  {lang === 'es' ? 'Visitá' : 'Visit'} {name} <span aria-hidden="true">↗</span>
                </a>
                <a href={project.repo} target="_blank" rel="noreferrer" className="editorial-action link-u"
                  data-analytics="github_star_click" data-project-name={project.name}>
                  <span aria-hidden="true">☆</span> {lang === 'es' ? 'Dale una estrella en GitHub' : 'Star on GitHub'}
                </a>
              </div>
            </div>
            {!compact && (
              <figure className="project-figure">
                <img src={project.screenshot} width={project.screenshotWidth} height={project.screenshotHeight}
                  loading="lazy" alt={copy.caption} />
                <figcaption>
                  <a href={project.screenshotSource} className="link-u" target="_blank" rel="noreferrer">
                    {lang === 'es' ? 'Ver el material original en GitHub' : 'View the original on GitHub'} <span aria-hidden="true">↗</span>
                  </a>
                </figcaption>
              </figure>
            )}
          </article>
        );
      })}
    </div>
  );
}
