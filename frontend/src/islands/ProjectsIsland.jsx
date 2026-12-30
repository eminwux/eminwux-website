import React from 'react';
import Nav from '../components/Nav';
import Projects from '../components/Projects';
import { LanguageProvider } from '../i18n/LanguageContext';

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
      </main>
    </LanguageProvider>
  );
}
