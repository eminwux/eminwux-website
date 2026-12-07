import React, { useEffect } from "react";
import Nav from "../components/Nav";
import IdentityTerminal from "../components/IdentityTerminal";
import SideHeader from "../components/home/SideHeader";
import Neofetch from "../components/home/Neofetch";
import CTA from "../components/home/CTA";
import { LanguageProvider, useLanguage } from "../i18n/LanguageContext";
import { PROFILE } from "../data/site";
import { HOME } from "../constants/testIds";

const HomeBody = () => {
  const { t } = useLanguage();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <>
      <Nav />
      <main>
        <IdentityTerminal />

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
