import React from 'react';
import Nav from '../components/Nav';
import YouTube from '../components/YouTube';
import { LanguageProvider } from '../i18n/LanguageContext';

export default function YouTubeIsland(locale) {
  return (
    <LanguageProvider {...locale}>
      <Nav />
      <main id="main-content" tabIndex={-1} className="container-x reading-page wide-page">
        <YouTube />
      </main>
    </LanguageProvider>
  );
}
