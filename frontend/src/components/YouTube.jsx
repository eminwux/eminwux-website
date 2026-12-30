import React, { useEffect, useState } from 'react';
import { VIDEOS, PLAYLISTS, SOCIAL } from '../data/site';
import { documentaryCopy, topics, videoNotes } from '../data/documentaries';
import { HOME } from '../constants/testIds';
import { useLanguage } from '../i18n/LanguageContext';
import FeaturedVideoCard from './home/FeaturedVideoCard';

export default function YouTube() {
  const { lang, link } = useLanguage();
  const [subject, setSubject] = useState('');
  const copy = documentaryCopy[lang];

  useEffect(() => {
    function syncSubject() {
      const hash = window.location.hash.slice(1);
      setSubject(Object.hasOwn(topics, hash) ? hash : '');
    }
    syncSubject();
    window.addEventListener('hashchange', syncSubject);
    return () => window.removeEventListener('hashchange', syncSubject);
  }, []);

  const visibleVideos = subject ? VIDEOS.filter(({ id }) => videoNotes[id]?.topics.includes(subject)) : VIDEOS;

  return (
    <div id="youtube" data-testid={HOME.youtube}>
      <header className="page-heading">
        <p className="shell-command" aria-hidden="true"><span>$</span> ls ~/documentaries</p>
        <h1>{copy.title}</h1>
        <p>{copy.description}</p>
        <a href={`${SOCIAL.youtube}?sub_confirmation=1`} className="terminal-button" target="_blank" rel="noreferrer"
          data-analytics="youtube_subscribe_click">{copy.subscribe} ↗</a>
          <a className="editorial-action link-u block mt-3" href={link('/talks/')}>{lang === 'es' ? 'Charlas y entrevistas en otros canales' : 'Talks & interviews on other channels'} ↗</a>
      </header>
      <nav className="topic-filter" aria-label={copy.filter}>
        <h2>{copy.filter}</h2>
        <ul className="topic-tags">
          <li><a href="#youtube" className="terminal-button" aria-current={!subject ? 'true' : undefined}>{copy.all}</a></li>
          {Object.entries(topics).map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className="terminal-button"
              aria-current={subject === id ? 'true' : undefined}>{label[lang]}</a></li>
          ))}
        </ul>
      </nav>
      <p className="sr-only" role="status">{visibleVideos.length} videos</p>
      <div className="documentary-grid">
        {visibleVideos.map((video) => <FeaturedVideoCard key={video.id} video={video} />)}
      </div>
      <section className="editorial-section" aria-labelledby="playlists-title">
        <div className="section-top"><h2 id="playlists-title">{copy.playlists}</h2></div>
        <ul className="editorial-list">
          {PLAYLISTS.map((playlist, index) => (
            <li key={playlist.url} className="editorial-row">
              <h3><a href={playlist.url} target="_blank" rel="noreferrer" className="link-u"
                data-testid={`${HOME.playlistCard}-${index}`} data-analytics="youtube_video_click">
                <span lang="es">{playlist.title}</span> <span aria-hidden="true">↗</span>
              </a></h3>
              <p>{playlist.description[lang]}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
