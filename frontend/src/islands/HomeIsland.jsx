import React, { useEffect } from "react";
import Nav from "../components/Nav";
import IdentityTerminal from "../components/IdentityTerminal";
import SideHeader from "../components/home/SideHeader";
import AboutSnippet from "../components/home/AboutSnippet";
import FeaturedVideoCard from "../components/home/FeaturedVideoCard";
import Community from "../components/home/Community";
import ProjectCard from "../components/home/ProjectCard";
import StackList from "../components/home/StackList";
import Neofetch from "../components/home/Neofetch";
import CTA from "../components/home/CTA";
import { LanguageProvider, useLanguage } from "../i18n/LanguageContext";
import { ArrowRight, Github } from "lucide-react";
import { PROFILE, VIDEOS, PROJECTS, SOCIAL } from "../data/site";
import { HOME } from "../constants/testIds";

// The landing page follows the hero's story: Emiliano on one side, inwx on
// the other, with the pipe between them, then both merged as eminwux.
const HomeBody = () => {
  const { t } = useLanguage();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  const featuredVideos = VIDEOS.slice(0, 3);
  return (
    <>
      <Nav />
      <main>
        <IdentityTerminal />

        <div className="container-x sides">
          <section className="side" data-testid={HOME.sideEmiliano} aria-labelledby="side-emiliano">
            <SideHeader id="side-emiliano" token={PROFILE.name.split(" ")[0]} tone="fg" subtitle={t('home.sides.emiliano')} />
            <AboutSnippet />
            <div className="side-block">
              <h3 className="section-h">
                <span aria-hidden="true" style={{ color: "var(--accent)" }}>$</span>
                <span>{t('home.featuredVideos')}</span>
              </h3>
              <div className="video-grid">
                {featuredVideos.map((video, i) => <FeaturedVideoCard key={video.id} video={video} index={i} />)}
              </div>
              <a href="/youtube" className="link-u focus-ring side-more">
                {t('home.viewAllVideos')} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
            <Community />
          </section>

          <div className="sides-pipe" aria-hidden="true">|</div>

          <section className="side" data-testid={HOME.sideInwx} aria-labelledby="side-inwx">
            <SideHeader id="side-inwx" token={PROFILE.nick} tone="inwx" subtitle={t('home.sides.inwx')} />
            <div className="side-block">
              <h3 className="section-h">
                <span aria-hidden="true" style={{ color: "var(--accent)" }}>$</span>
                <span>{t('home.openSource')}</span>
              </h3>
              <div className="project-stack">
                {PROJECTS.map((project) => <ProjectCard key={project.id} project={project} />)}
              </div>
              <a href="/projects" className="link-u focus-ring side-more">
                {t('home.viewAllProjects')} <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
            <StackList />
            <a href={SOCIAL.github} target="_blank" rel="noreferrer" className="link-u focus-ring side-more side-github">
              <Github size={15} aria-hidden="true" /> {SOCIAL.github.replace("https://", "")}
            </a>
          </section>
        </div>

        <section className="container-x merged" data-testid={HOME.sideEminwux} aria-labelledby="side-eminwux">
          <SideHeader id="side-eminwux" token={PROFILE.handle} tone="accent" subtitle={t('home.sides.eminwux')} />
          <Neofetch />
          <CTA />
        </section>
      </main>
    </>
  );
};

export default function HomeIsland() {
  return (
    <LanguageProvider>
      <HomeBody />
    </LanguageProvider>
  );
}
