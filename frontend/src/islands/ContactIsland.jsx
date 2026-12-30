import React from 'react';
import Nav from '../components/Nav';
import Contact from '../components/Contact';
import { speaking } from '../data/speaking';
import { LanguageProvider } from '../i18n/LanguageContext';
import { localizedPath } from '../i18n/routes';

export default function ContactIsland({ title, ...locale }) {
  const { lang } = locale;
  return (
    <LanguageProvider {...locale}>
      <Nav />
      <main id="main-content" tabIndex={-1} className="container-x reading-page">
        <header className="page-heading">
          <p className="shell-command" aria-hidden="true"><span>$</span> cat ~/.contact</p>
          <h1>{title}</h1>
        </header>
        <Contact />
        <a href={localizedPath(speaking.path, lang)} className="editorial-action link-u inline-block mt-6">
          {speaking[lang].title} <span aria-hidden="true">↗</span>
        </a>
      </main>
    </LanguageProvider>
  );
}
