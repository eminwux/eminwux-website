import React from 'react';
import { Github, Instagram, Linkedin, Menu, Twitter, Youtube } from 'lucide-react';
import { HOME } from '../constants/testIds';
import { SOCIAL, SOCIAL_PROFILE_LABELS } from '../data/site';
import { localizedPath } from '../i18n/routes';
import { useLanguage } from '../i18n/LanguageContext';

const routes = [
  ['/projects/', 'projects', HOME.navProjects],
  ['/youtube/', 'youtube', HOME.navYoutube],
  ['/blog/', 'blog', 'nav-blog'],
  ['/references/', 'references', 'nav-references'],
  ['/about/', 'about', HOME.navAbout],
  ['/community/', 'community', HOME.navCommunity],
  ['/contact/', 'contact', HOME.navContact],
];

const socials = [
  ['github', Github, HOME.socialGithub],
  ['twitter', Twitter, HOME.socialTwitter],
  ['linkedin', Linkedin, HOME.socialLinkedin],
  ['youtube', Youtube, HOME.socialYoutube],
  ['instagram', Instagram, HOME.socialInstagram],
];

export default function Nav() {
  const { lang, path, alternates, t, link } = useLanguage();
  const originalPath = path.replace(/^\/es(?=\/|$)/, '') || '/';
  const languageLabel = lang === 'es' ? 'Idioma' : 'Language';

  return (
    <header className="site-nav">
      <div className="container-x nav-inner">
        <a href={link('/')} data-testid={HOME.navHome} className="nav-brand" aria-current={originalPath === '/' ? 'page' : undefined}>
          <span className="nav-prompt" aria-hidden="true">$_</span>
          <span>eminwux<span className="accent">.com</span></span>
        </a>
        <nav aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'} className="nav-desktop">
          {routes.map(([href, key, testId]) => (
            <a key={href} href={link(href)} className="link-u" data-testid={testId}
              aria-current={originalPath.replace(/\/$/, '') === href.slice(0, -1) ? 'page' : undefined}
              data-analytics={key === 'contact' ? 'contact_click' : undefined}>
              <span aria-hidden="true">~/</span>{t(`nav.${key}`)}
            </a>
          ))}
        </nav>
        <div className="nav-language" role="group" aria-label={languageLabel}>
          {['en', 'es'].map((locale) => {
            const alternate = alternates.find(({ lang: value }) => value === locale);
            const fallback = originalPath.startsWith('/video/') ? '/youtube/' :
              originalPath.startsWith('/blog/') ? '/blog/' : '/';
            const href = alternate?.href ?? (locale === lang ? path : localizedPath(fallback, locale));
            return (
              <a key={locale} href={href} hrefLang={locale} lang={locale}
                data-testid={`lang-${locale}`} aria-current={lang === locale ? 'true' : undefined}
                aria-label={locale === 'en' ? 'EN English' : 'ES Español'}>{locale.toUpperCase()}</a>
            );
          })}
        </div>
        <details className="nav-mobile">
          <summary aria-label={lang === 'es' ? 'Menú de navegación' : 'Navigation menu'}><Menu size={19} aria-hidden="true" /></summary>
          <nav aria-label={lang === 'es' ? 'Navegación principal' : 'Main navigation'}>
            {routes.map(([href, key, testId]) => (
              <a key={href} href={link(href)} className="link-u" data-testid={`${testId}-mobile`}
                aria-current={originalPath.replace(/\/$/, '') === href.slice(0, -1) ? 'page' : undefined}
                data-analytics={key === 'contact' ? 'contact_click' : undefined}>
                <span aria-hidden="true">~/</span>{t(`nav.${key}`)}
              </a>
            ))}
            <div className="nav-socials">
              {socials.map(([key, Icon, testId]) => (
                <a key={key} href={SOCIAL[key]} target="_blank" rel="noreferrer" aria-label={SOCIAL_PROFILE_LABELS[key]}
                  className="hover-glow" data-testid={testId} data-analytics="contact_click"><Icon size={17} aria-hidden="true" /></a>
              ))}
            </div>
          </nav>
        </details>
      </div>
    </header>
  );
}
