import React from "react";
import { TerminalWindow, Prompt, Comment } from "./Terminal";
import { SOCIAL } from "../data/site";
import { HOME } from "../constants/testIds";
import { Github, Twitter, Linkedin, Youtube, Instagram, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";

const Row = ({ Icon, label, value, href, testid }) => (
  <a href={href} target="_blank" rel="noreferrer" data-testid={testid} data-analytics="contact_click"
     style={{
       textDecoration: "none",
       display: "flex", alignItems: "center", justifyContent: "space-between",
       padding: "14px 18px",
       borderTop: "1px dashed var(--border)",
       transition: "background 0.2s"
     }}
     onMouseEnter={(e) => e.currentTarget.style.background = "rgba(163,230,53,0.04)"}
     onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}
  >
    <div className="contact-row-content">
      <Icon size={15} style={{ color: "var(--accent)" }} />
      <span style={{ color: "var(--fg-dim)", fontSize: 13 }}>{label}</span>
      <span style={{ color: "var(--fg)", fontSize: 14, overflowWrap: "anywhere" }}>{value}</span>
    </div>
    <ArrowUpRight size={15} style={{ color: "var(--fg-mute)" }} />
  </a>
);

const Contact = () => {
  const { t, lang, link } = useLanguage();

  return (
    <section id="contact" data-testid={HOME.contact} >
      <div className="contact-panel">
        <TerminalWindow title="contact.sh" path="~/.ssh">
          <Prompt cmd="cat ~/.contact" />
          <Comment># {t('contact.comment1')}</Comment>
          <Comment># {t('contact.comment2')}</Comment>
          <a className="editorial-action link-u block mt-3" href={link('/talks/')}>{lang === 'es' ? 'Ver participaciones anteriores' : 'See previous speaking appearances'} ↗</a>
        </TerminalWindow>

        <div className="win">
          <div className="win-bar">
            <span className="dot" style={{ background: "#ff5f56" }} />
            <span className="dot" style={{ background: "#ffbd2e" }} />
            <span className="dot" style={{ background: "#27c93f" }} />
            <span style={{ marginLeft: 8 }}>— {t('contact.windowTitle')}</span>
          </div>
          <div>
            <Row Icon={Mail}     label={t('contact.email')}    value="me@eminwux.com"             href={SOCIAL.email}   testid={HOME.socialEmail} />
            <Row Icon={Github}   label={t('contact.github')}   value="github.com/eminwux"         href={SOCIAL.github}  testid={`${HOME.socialGithub}-row`} />
            <Row Icon={Twitter}  label={t('contact.x')}        value="x.com/eminwux"              href={SOCIAL.twitter} testid={`${HOME.socialTwitter}-row`} />
            <Row Icon={Linkedin} label={t('contact.linkedin')} value="linkedin.com/in/eminwux"    href={SOCIAL.linkedin} testid={`${HOME.socialLinkedin}-row`} />
            <Row Icon={Youtube}  label={t('contact.youtube')}  value="youtube.com/@eminwux"       href={SOCIAL.youtube} testid={`${HOME.socialYoutube}-row`} />
            <Row Icon={Instagram} label={t('contact.instagram')} value="instagram.com/eminwux"    href={SOCIAL.instagram} testid={`${HOME.socialInstagram}-row`} />
          </div>
        </div>
      </div>

    </section>
  );
};

export default Contact;
