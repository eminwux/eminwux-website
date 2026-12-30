import React from 'react';
import Nav from '../components/Nav';
import { LanguageProvider } from '../i18n/LanguageContext';

export default function NavIsland(props) {
  return <LanguageProvider {...props}><Nav /></LanguageProvider>;
}
