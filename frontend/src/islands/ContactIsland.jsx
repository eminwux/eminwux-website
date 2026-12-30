import React from 'react';
import Nav from '../components/Nav';
import Contact from '../components/Contact';
import { LanguageProvider } from '../i18n/LanguageContext';

export default function ContactIsland({ title, ...locale }) {
  return (
    <LanguageProvider {...locale}>
      <Nav />
      <main id="main-content" tabIndex={-1} className="container-x reading-page">
        <header className="page-heading">
          <p className="shell-command" aria-hidden="true"><span>$</span> cat ~/.contact</p>
          <h1>{title}</h1>
        </header>
        <Contact />
      </main>
    </LanguageProvider>
  );
}
