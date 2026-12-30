import React, { useState } from 'react';
import { Headphones, Play } from 'lucide-react';
import Nav from '../components/Nav';
import VideoThumbnail from '../components/VideoThumbnail';
import { LanguageProvider } from '../i18n/LanguageContext';
import { appearances, talksTitle, talksIntro, types, tracking } from '../data/appearances';
import { speaking } from '../data/speaking';
import { localizedPath } from '../i18n/routes';
import { formatDate } from '../components/ReferenceList';

export default function TalksIsland(locale) {
  const { lang } = locale;
  const es = lang === 'es';
  const [active, setActive] = useState(null);
  return (
    <LanguageProvider {...locale}>
      <Nav />
      <main data-pagefind-body="" id="main-content" tabIndex={-1} className="container-x reading-page wide-page">
        <header className="page-heading">
          <p className="shell-command" aria-hidden="true"><span>$</span> ls -lt ~/talks/</p>
          <h1>{talksTitle[lang]}</h1>
          <p>{talksIntro[lang]}</p>
          <a href={localizedPath(speaking.path, lang)} className="editorial-action link-u inline-block mt-4">
            {speaking[lang].title} <span aria-hidden="true">↗</span>
          </a>
        </header>
        {appearances.map(item => {
          const { id, title, youtubeId, youtubeUrl, audioUrl, duration, channel, language } = item;
          const embed = youtubeId && `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1`;
          const attrs = tracking(item, 'talks');
          return (
            <article key={id} id={id} className="talk-row" aria-labelledby={id + '-title'}>
              {!youtubeId ? (
                <a className="talk-audio" href={audioUrl} data-analytics="appearance_audio_click" {...attrs}>
                  <Headphones size={48} aria-hidden="true" />{es ? 'Solo audio' : 'Audio only'}
                </a>
              ) : active === id ? (
                <iframe src={embed} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
              ) : (
                <button className="thumb" aria-label={`${es ? 'Reproducir' : 'Play'} ${title}`}
                  onClick={() => setActive(id)} data-analytics="appearance_play" data-destination={embed} {...attrs}>
                  <VideoThumbnail video={{ id: youtubeId }} />
                  <span className="documentary-play"><Play size={18} fill="currentColor" /></span>
                  {duration && <span className="documentary-duration">{duration}</span>}
                </button>
              )}
              <div>
                <div className="row-meta">
                  <span className="accent">{youtubeId ? item.year : formatDate(item.audioDate || String(item.year), lang)}</span>
                  <span>{types[item.category][lang]}</span>
                  <span lang={language}>{language === 'es' ? 'Español' : 'English'}</span>
                </div>
                <h2 id={id + '-title'} lang={language}>{title}</h2>
                <div>{[channel, item.event].filter(Boolean).join(' · ')}</div>
                <p>{item.description[lang]}</p>
                <div className="talk-actions">
                  {youtubeUrl && <a className="editorial-action link-u" href={youtubeUrl} data-analytics="appearance_youtube_click" {...attrs}>
                    {es ? 'Ver en YouTube' : 'Watch on YouTube'} ↗
                  </a>}
                  {audioUrl && <a className="editorial-action link-u" href={audioUrl} data-analytics="appearance_audio_click" {...attrs}>
                    {es ? 'Escuchar podcast' : 'Listen to podcast'}{youtubeId && ' · iVoox'} ↗
                  </a>}
                  {item.relatedReferenceId && (
                    <a className="editorial-action link-u" href={localizedPath(`/references/#${item.relatedReferenceId}`, lang)}>
                      {es ? 'Cobertura del foro' : 'Forum coverage'} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </main>
    </LanguageProvider>
  );
}
