import React from "react";
import { TerminalWindow, Prompt } from "../Terminal";
import { PROFILE } from "../../data/site";
import { useLanguage } from "../../i18n/LanguageContext";

// The logo neofetch would print for this host: the hero's terminal, small.
// Plain ASCII on purpose: box-drawing glyphs are not in the web font's subset
// and fall back to a face with different widths.
const ART = [
  "+----------------+",
  "| o o o          |",
  "+----------------+",
  "|                |",
  "|  $ whoami      |",
  "|  eminwux_      |",
  "|                |",
  "+----------------+"
].join("\n");

const SWATCHES = ["--fg", "--magenta", "--accent", "--amber", "--cyan", "--fg-mute"];

// The home stats as `neofetch` output. The keys stay in English, like the
// output of any command; the values are translated.
const Neofetch = () => {
  const { t } = useLanguage();
  const rows = [
    { key: "role",   value: t('hero.role') },
    { key: "titles", value: `${t('home.stats.linuxVeteran')} · ${t('home.stats.unixHistorian')}` },
    { key: "uptime", figure: "20+",   value: t('home.stats.experience') },
    { key: "views",  figure: "400K+", value: t('home.stats.ytViews') },
    { key: "oss",    figure: "2",     value: t('home.stats.ossProjects') },
    { key: "host",   value: PROFILE.location }
  ];
  return (
    <TerminalWindow title="zsh" path="~/eminwux">
      <Prompt cmd="neofetch" />
      <div className="neofetch">
        <pre className="neofetch-art" aria-hidden="true">{ART}</pre>
        <div className="neofetch-info">
          <div className="neofetch-title" aria-hidden="true">
            <span className="prompt-user">{PROFILE.handle}</span>
            <span className="prompt-arrow">@</span>
            <span className="prompt-host">linux</span>
          </div>
          <div className="neofetch-rule" aria-hidden="true">{"-".repeat(`${PROFILE.handle}@linux`.length)}</div>
          <dl className="neofetch-rows">
            {rows.map((row) => (
              <div key={row.key} className="neofetch-row">
                <dt>{row.key}</dt>
                <dd>
                  {row.figure && <><b>{row.figure}</b>{" "}</>}
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="neofetch-swatches" aria-hidden="true">
            {SWATCHES.map((name) => <span key={name} style={{ background: `var(${name})` }} />)}
          </div>
        </div>
      </div>
    </TerminalWindow>
  );
};

export default Neofetch;
