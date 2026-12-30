import React from 'react';
import Nav from '../components/Nav';
import IdentityTerminal from '../components/IdentityTerminal';
import Projects from '../components/Projects';
import FeaturedVideoCard from '../components/home/FeaturedVideoCard';
import ReferenceList from '../components/ReferenceList';
import Milestones from '../components/Milestones';
import { LanguageProvider, useLanguage } from '../i18n/LanguageContext';
import { PROFILE, VIDEOS, SOCIAL, COMMUNITY } from '../data/site';
import { book, homepage } from '../data/editorial';
import { referenceById, references } from '../data/references';

const featuredVideos = ['RJYe_uRVJi4', 'Kqbg1xHZbuw', '1QFqUFEPGRw']
  .map((id) => VIDEOS.find((video) => video.id === id));

function Section({ id, title, command, action, children }) {
  return (
    <section className="editorial-section" aria-labelledby={id}>
      <div className="section-top">
        <div>
          <p className="shell-command" aria-hidden="true"><span>$</span> {command}</p>
          <h2 id={id}>{title}</h2>
        </div>
        {action && <a className="editorial-action link-u" href={action.href}>{action.label} <span aria-hidden="true">↗</span></a>}
      </div>
      {children}
    </section>
  );
}

function HomeBody({ posts }) {
  const { lang, link, t } = useLanguage();
  const copy = homepage[lang];
  const draft = referenceById.eson;

  return (
    <>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <section className="container-x home-hero" aria-labelledby="home-title">
          <div className="hero-intro">
            <p className="shell-command" aria-hidden="true"><span>$</span> whoami</p>
            <h1 id="home-title">{PROFILE.name}<span className="hero-handle">/{PROFILE.handle}</span></h1>
            <p className="hero-tagline">{copy.tagline}</p>
            <p className="hero-bio">{copy.intro}</p>
            <div className="hero-actions">
              <a className="terminal-button primary" href={link('/projects/')}>{copy.projectsAction} <span aria-hidden="true">↗</span></a>
              <a className="terminal-button" href={link('/youtube/')}>{copy.videoAction}</a>
              <a className="editorial-action link-u" href={link('/about/')}>{copy.aboutAction} <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <IdentityTerminal />
        </section>

        <div className="container-x home-sections">
          <Section id="recognition" title={copy.recognition} command="grep -r eminwux /world"
            action={{ href: link('/references/'), label: copy.referencesAction }}>
            <ReferenceList lang={lang} compact entries={references.filter(({ featured }) => featured)} />
          </Section>

          <Section id="projects" title={copy.projects} command="ls ~/projects"
            action={{ href: link('/projects/'), label: t('home.viewAllProjects') }}>
            <Projects compact />
          </Section>

          <Section id="documentaries" title={copy.videos} command="ls ~/documentaries"
            action={{ href: link('/youtube/'), label: t('home.viewAllVideos') }}>
            <div className="documentary-grid">
              {featuredVideos.map((video) => <FeaturedVideoCard key={video.id} video={video} />)}
            </div>
          </Section>

          <Section id="articles" title={copy.articles} command="ls -t ~/blog"
            action={{ href: link('/blog/'), label: copy.articlesAction }}>
            <ul className="editorial-list">
              {posts.map((post) => (
                <li key={post.slug} className="editorial-row">
                  <div className="row-meta">
                    <time dateTime={post.date}>{new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(post.date))}</time>
                  </div>
                  <h3><a className="link-u" href={`/blog/${post.slug}/`} lang={post.lang}>{post.title}</a></h3>
                  <p lang={post.lang}>{post.description}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="publications" title={copy.publications} command="cat ~/publications"
            action={{ href: link('/references/#publications'), label: copy.referencesAction }}>
            <ul className="editorial-list publication-grid">
              <li className="editorial-row">
                <div className="row-meta"><span>{book.publisher}</span><time dateTime={book.year}>{book.year}</time></div>
                <h3><a href={link(book.path)} className="link-u" data-analytics="publication_click"><span lang="es">{book.title}</span> <span aria-hidden="true">↗</span></a></h3>
                <p>{book.description[lang]}</p>
              </li>
              <li className="editorial-row">
                <div className="row-meta"><span>{draft.organization}</span><time dateTime={draft.date}>{draft.date.slice(0, 4)}</time></div>
                <h3><a href={draft.url} className="link-u" data-analytics="publication_click"><span lang="en">{draft.title}</span> <span aria-hidden="true">↗</span></a></h3>
                <p>{draft.description[lang]}</p>
              </li>
            </ul>
          </Section>

          <Section id="milestones" title={copy.milestones} command="git log --oneline"
            action={{ href: link('/about/#timeline'), label: copy.timelineAction }}>
            <Milestones selected />
          </Section>

          <Section id="community" title={copy.community} command="join --channel discord">
            <p>{copy.communityIntro}</p>
            <div className="inline-actions">
              <a href={COMMUNITY.discord} className="terminal-button" target="_blank" rel="noreferrer" data-analytics="discord_join_click">{t('home.community.join')} ↗</a>
              <a href={link('/community/')} className="link-u editorial-action">{t('home.community.learnMore')} ↗</a>
            </div>
          </Section>

          <Section id="contact" title={copy.contact} command="mail me@eminwux.com">
            <p>{copy.contactIntro}</p>
            <div className="inline-actions">
              <a href={SOCIAL.email} className="terminal-button primary" data-analytics="contact_click">{copy.contactAction} ↗</a>
              <a href={`${SOCIAL.youtube}?sub_confirmation=1`} className="link-u editorial-action" data-analytics="youtube_subscribe_click">{t('home.cta.subscribe')} ↗</a>
            </div>
          </Section>
        </div>
      </main>
    </>
  );
}

export default function HomeIsland({ posts, ...locale }) {
  return <LanguageProvider {...locale}><HomeBody posts={posts} /></LanguageProvider>;
}
