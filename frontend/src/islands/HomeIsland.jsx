import { appearances, talksTitle, tracking } from '../data/appearances';
import { Headphones, Play } from 'lucide-react';
import React from 'react';
import Nav from '../components/Nav';
import IdentityTerminal from '../components/IdentityTerminal';
import Projects from '../components/Projects';
import FeaturedVideoCard from '../components/home/FeaturedVideoCard';
import PublicationList from '../components/PublicationList';
import ReferenceList from '../components/ReferenceList';
import Milestones from '../components/Milestones';
import { LanguageProvider, useLanguage } from '../i18n/LanguageContext';
import { PROFILE, VIDEOS, SOCIAL, COMMUNITY } from '../data/site';
import { homepage } from '../data/editorial';
import { speaking } from '../data/speaking';
import { publications, references } from '../data/references';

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
        {action && <a className="editorial-action link-u" href={action.href} data-analytics={action.analytics} data-source-section={action.analytics && "home"}>{action.label} <span aria-hidden="true">↗</span></a>}
      </div>
      {children}
    </section>
  );
}

function HomeBody({ posts }) {
  const { lang, link, t } = useLanguage();
  const copy = homepage[lang];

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

          <Section id="talks" title={talksTitle[lang]} command="ls ~/talks/"
            action={{ href: link('/talks/'), label: lang === 'es' ? 'Ver todas las charlas' : 'View all talks', analytics: 'view_all_talks_click' }}>
            <div className="documentary-grid">
              {appearances.filter(item => item.featured).map(item => (
                <a key={item.id} className="win p-4 focus-ring" href={link('/talks/#' + item.id)}
                  data-analytics="appearance_click" {...tracking(item, 'home')}>
                  <div className="row-meta">
                    {item.youtubeId ? <Play size={16} /> : <Headphones size={16} />}
                    <span className="accent">{item.year}</span> {item.channel}
                  </div>
                  <h3 className="mt-3" lang={item.language}>{item.title}</h3>
                </a>
              ))}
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
            action={{ href: link('/references/'), label: copy.referencesAction }}>
            <PublicationList entries={publications} lang={lang} />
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
              <a href={link(speaking.path)} className="editorial-action link-u">{speaking[lang].title} <span aria-hidden="true">↗</span></a>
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
