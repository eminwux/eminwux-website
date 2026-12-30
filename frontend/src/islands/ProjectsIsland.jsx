import React from 'react';
import Nav from '../components/Nav';
import Projects from '../components/Projects';
import { PROJECTS } from '../data/site';
import { researchBySlug } from '../data/research';
import { localizedPath } from '../i18n/routes';
import { LanguageProvider } from '../i18n/LanguageContext';

const secondaryProjects = PROJECTS.filter((project) => project.secondary);

function OtherProjects({ lang }) {
  const isSpanish = lang === 'es';
  return (
    <section className="editorial-section" aria-labelledby="other-projects">
      <div className="section-top">
        <h2 id="other-projects">{isSpanish ? 'Otros proyectos de código abierto' : 'Other open-source projects'}</h2>
      </div>
      <div className="project-grid">
        {secondaryProjects.map((project) => {
          const research = researchBySlug[project.researchSlug];
          const tracking = { 'data-analytics': 'project_website_click', 'data-project-name': project.name };
          return (
            <article id={project.id} key={project.id} className="project-entry project-copy">
              <h3 className="accent">{project.name}</h3>
              <p>{project[lang].description}</p>
              <ul className="topic-tags mt-4">
                {project.stack.map((technology) => <li className="tag" key={technology}>{technology}</li>)}
              </ul>
              <div className="inline-actions">
                <a href={project.repo} target="_blank" rel="noreferrer" className="terminal-button" {...tracking}>
                  {isSpanish ? 'Repositorio en GitHub' : 'GitHub repository'}
                  <span className="sr-only"> {project.name}</span> <span aria-hidden="true">↗</span>
                </a>
                <a href={project.repo} target="_blank" rel="noreferrer" className="editorial-action link-u"
                  data-analytics="github_star_click" data-project-name={project.name}>
                  <span aria-hidden="true">☆</span> {isSpanish ? 'Dale una estrella en GitHub' : 'Star on GitHub'}
                  <span className="sr-only"> {project.name}</span>
                </a>
                {project.helmCharts && (
                  <a href={project.helmCharts} target="_blank" rel="noreferrer" className="editorial-action link-u" {...tracking}>
                    {isSpanish ? 'Charts de Helm' : 'Helm charts'} <span aria-hidden="true">↗</span>
                  </a>
                )}
                {research && (
                  <a href={localizedPath(research.path, lang)} className="editorial-action link-u" {...tracking}>
                    {isSpanish ? 'Investigación KWIF' : 'KWIF research'} <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.relatedReferenceId && (
                  <a href={localizedPath(`/references/#${project.relatedReferenceId}`, lang)} className="editorial-action link-u">
                    {isSpanish ? 'Contribución a SPIFFE Helper' : 'SPIFFE Helper contribution'} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function ProjectsIsland({ title, ...locale }) {
  return (
    <LanguageProvider {...locale}>
      <Nav />
      <main id="main-content" tabIndex={-1} className="container-x reading-page wide-page">
        <header className="page-heading">
          <p className="shell-command" aria-hidden="true"><span>$</span> ls -la ~/projects</p>
          <h1>{title}</h1>
        </header>
        <Projects />
        <OtherProjects lang={locale.lang} />
      </main>
    </LanguageProvider>
  );
}
