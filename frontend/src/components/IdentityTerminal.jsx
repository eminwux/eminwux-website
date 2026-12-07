import React, { useCallback, useEffect, useLayoutEffect, useReducer, useRef } from "react";
import { TerminalWindow, Prompt } from "./Terminal";
import { PROFILE } from "../data/site";
import { HOME } from "../constants/testIds";
import { useLanguage } from "../i18n/LanguageContext";

const SEEN_KEY = "eminwux-intro-seen";
const CONSENT_DIALOG_ID = "cookie-consent-dialog";
const NICK = "inwx";

// ── The story, as data ───────────────────────────────────────────────
// Each step belongs to a `frame` (1–8). When the last step of a frame has
// run, the root's `data-step` becomes that frame number.
const TIMELINE = [
  // 1 · $ whoami
  { frame: 1, kind: "pause", ms: 350 },
  { frame: 1, kind: "type", target: "cmd", text: "whoami", per: 70 },
  // 2 · the real name
  { frame: 2, kind: "pause", ms: 260 },
  { frame: 2, kind: "type", target: "name", text: PROFILE.name, tone: "fg", per: 42 },
  // 3 · the surname goes
  { frame: 3, kind: "pause", ms: 560 },
  { frame: 3, kind: "erase", count: 8, per: 46 },
  // 4 · the IRC nick arrives next to it
  { frame: 4, kind: "pause", ms: 160 },
  { frame: 4, kind: "append", note: "irc", per: 85, parts: [
    { text: "| ", tone: "pipe" },
    { text: NICK, tone: "inwx" }
  ] },
  // 5 · Emiliano shrinks to Em
  { frame: 5, kind: "pause", ms: 760 },
  { frame: 5, kind: "erase", from: 8, count: 6, lead: 160, per: 58 },
  // 6 · the two halves slide together
  { frame: 6, kind: "pause", ms: 320 },
  { frame: 6, kind: "collapse", ms: 620 },
  // 7 · the Unix `u`
  { frame: 7, kind: "pause", ms: 240 },
  { frame: 7, kind: "insert", at: 5, text: "u", tone: "accent", lead: 220, per: 200, settle: 320 },
  // 8 · the handle
  { frame: 8, kind: "pause", ms: 640 },
  { frame: 8, kind: "final" }
];

// Flatten the timeline into ticks: one state change each, with the time to
// wait before it. A pause adds to the wait of the tick that follows it.
function compile(timeline) {
  const ticks = [];
  let carry = 0;
  const push = (wait, tick) => {
    ticks.push({ wait: wait + carry, ...tick });
    carry = 0;
  };
  timeline.forEach((step, s) => {
    const before = ticks.length;
    switch (step.kind) {
      case "pause":
        carry += step.ms;
        break;
      case "type":
        [...step.text].forEach((ch, i) => push(step.per, step.target === "cmd"
          ? { op: "cmd", ch }
          : { op: "put", ch, tone: step.tone, id: `${s}.${i}` }));
        break;
      case "append": {
        let i = 0;
        step.parts.forEach((part) => [...part.text].forEach((ch) => {
          push(step.per, { op: "put", ch, tone: part.tone, id: `${s}.${i}`, note: i === 0 ? step.note : undefined });
          i += 1;
        }));
        break;
      }
      case "erase":
        if (step.from != null) push(step.lead, { op: "caret", to: step.from, look: "block" });
        for (let i = 0; i < step.count; i += 1) push(step.per, { op: "back" });
        break;
      case "collapse":
        push(0, { op: "collapse" });
        push(step.ms, { op: "settle" });
        break;
      case "insert":
        push(step.lead, { op: "caret", to: step.at, look: "bar" });
        [...step.text].forEach((ch, i) => push(step.per, { op: "put", ch, tone: step.tone, id: `${s}.${i}` }));
        push(step.settle, { op: "merge" });
        break;
      case "final":
        push(0, { op: "final" });
        break;
      default:
        break;
    }
    const next = timeline[s + 1];
    if (ticks.length > before && (!next || next.frame !== step.frame)) {
      ticks[ticks.length - 1].frame = step.frame;
    }
  });
  return ticks;
}

const TICKS = compile(TIMELINE);
const LAST_FRAME = TIMELINE[TIMELINE.length - 1].frame;

// The frame the server renders, and the one skip / reduced motion / a repeat
// visit land on.
const FINAL = {
  mode: "final",
  run: 0,
  tick: TICKS.length,
  frame: LAST_FRAME,
  cmd: "whoami",
  chars: [..."eminwux"].map((ch, i) => ({ id: `f.${i}`, ch, tone: "accent" })),
  caret: 7,
  look: "block",
  note: "aka",
  merged: true,
  collapsing: false,
  flip: 0
};

const BLANK = {
  mode: "playing",
  tick: 0,
  frame: 0,
  cmd: "",
  chars: [],
  caret: 0,
  look: "block",
  note: null,
  merged: false,
  collapsing: false
};

function applyTick(state, tick) {
  switch (tick.op) {
    case "cmd":
      return { ...state, cmd: state.cmd + tick.ch };
    case "put": {
      const chars = state.chars.slice();
      chars.splice(state.caret, 0, { id: tick.id, ch: tick.ch, tone: tick.tone });
      return { ...state, chars, caret: state.caret + 1, note: tick.note ?? state.note };
    }
    case "back": {
      const chars = state.chars.slice();
      chars.splice(state.caret - 1, 1);
      return { ...state, chars, caret: state.caret - 1 };
    }
    case "caret":
      return { ...state, caret: tick.to, look: tick.look };
    case "collapse":
      // The pipe and the spaces around it leave; `E` becomes `e`. The
      // survivors keep their keys, so the layout effect can slide them.
      return {
        ...state,
        chars: state.chars.map((c, i) => {
          if (c.tone === "pipe" || c.ch === " ") return { ...c, leaving: true };
          return i === 0 ? { ...c, ch: c.ch.toLowerCase() } : c;
        }),
        look: "hidden",
        collapsing: true,
        flip: state.flip + 1
      };
    case "settle": {
      const chars = state.chars.filter((c) => !c.leaving);
      return { ...state, chars, caret: chars.length, collapsing: false };
    }
    case "merge":
      return { ...state, merged: true, caret: state.chars.length, look: "block" };
    case "final":
      return { ...state, mode: "final", note: "aka" };
    default:
      return state;
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "start":
      return { ...BLANK, run: state.run + 1, flip: state.flip };
    case "hold":
      return { ...BLANK, mode: "waiting", run: state.run, flip: state.flip };
    case "release":
      return state.mode === "waiting" ? { ...BLANK, run: state.run + 1, flip: state.flip } : state;
    case "tick": {
      if (state.mode !== "playing") return state;
      const tick = TICKS[state.tick];
      if (!tick) return state;
      const next = applyTick(state, tick);
      return { ...next, tick: state.tick + 1, frame: tick.frame ?? state.frame };
    }
    case "skip":
      return state.mode === "final" ? state : { ...FINAL, run: state.run, flip: state.flip };
    default:
      return state;
  }
}

const IdentityTerminal = () => {
  const { t } = useLanguage();
  const [state, dispatch] = useReducer(reducer, FINAL);
  const lineRef = useRef(null);
  const offsets = useRef(new Map());
  const flipped = useRef(0);
  const playing = state.mode === "playing";
  const final = state.mode === "final";

  const markSeen = () => {
    try { sessionStorage.setItem(SEEN_KEY, "1"); } catch (e) { /* storage unavailable */ }
  };
  const play = useCallback(() => {
    markSeen();
    dispatch({ type: "start" });
  }, []);
  const skip = useCallback(() => dispatch({ type: "skip" }), []);

  // First visit of the session, motion allowed: play the story. Otherwise
  // the server-rendered final frame stays as it is. A first visit is also
  // when the cookie dialog covers the page, so the story waits for it to
  // close instead of playing behind it.
  useLayoutEffect(() => {
    let seen = false;
    let reduced = false;
    try { seen = sessionStorage.getItem(SEEN_KEY) === "1"; } catch (e) { /* storage unavailable */ }
    try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { /* no matchMedia */ }
    const root = document.documentElement;
    if (seen || reduced) {
      root.classList.remove("intro-pending");
      return undefined;
    }
    const dialog = document.getElementById(CONSENT_DIALOG_ID);
    if (!dialog || !dialog.open) {
      play();
      root.classList.remove("intro-pending");
      return undefined;
    }
    const release = () => {
      markSeen();
      dispatch({ type: "release" });
    };
    dispatch({ type: "hold" });
    root.classList.remove("intro-pending");
    dialog.addEventListener("close", release, { once: true });
    return () => dialog.removeEventListener("close", release);
  }, [play]);

  // The one timer loop: wait for the next tick, apply it, repeat.
  useEffect(() => {
    if (!playing) return undefined;
    const tick = TICKS[state.tick];
    if (!tick) return undefined;
    const id = setTimeout(() => dispatch({ type: "tick" }), tick.wait);
    return () => clearTimeout(id);
  }, [playing, state.tick, state.run]);

  useEffect(() => {
    if (!playing) return undefined;
    const onKey = (e) => { if (e.key === "Escape") skip(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing, skip]);

  // FLIP for the collapse. Every render records where each letter sits;
  // on the collapse render the survivors are put back where they were and
  // then released, so the CSS transform transition slides them together.
  useLayoutEffect(() => {
    const line = lineRef.current;
    if (!line) return;
    const letters = Array.from(line.querySelectorAll("[data-k]"));
    if (state.flip !== flipped.current) {
      flipped.current = state.flip;
      if (state.collapsing) {
        const before = offsets.current;
        letters.forEach((el) => {
          const was = before.get(el.dataset.k);
          if (was == null) return;
          el.style.transition = "none";
          if (el.dataset.leaving) {
            el.style.left = `${was}px`;
            el.style.opacity = "1";
          } else {
            el.style.transform = `translateX(${was - el.offsetLeft}px)`;
          }
        });
        line.getBoundingClientRect(); // commit the inverted positions
        letters.forEach((el) => {
          el.style.transition = "";
          el.style.transform = "";
          el.style.opacity = "";
        });
      }
    }
    const now = new Map();
    letters.forEach((el) => { if (!el.dataset.leaving) now.set(el.dataset.k, el.offsetLeft); });
    offsets.current = now;
  });

  const caret = <span key="caret" className={`identity-caret is-${state.look}`} />;
  const letters = state.chars.map((c) => (
    <span
      key={c.id}
      data-k={c.id}
      data-leaving={c.leaving ? "" : undefined}
      className={`identity-char t-${c.tone}${c.leaving ? " is-leaving" : ""}`}
    >
      {c.ch}
    </span>
  ));
  if (state.frame >= 1) letters.splice(state.caret, 0, caret);

  const lineClass = [
    "identity-name",
    state.collapsing ? "is-flipping" : "",
    state.merged ? "is-merged glow-text" : ""
  ].filter(Boolean).join(" ");

  return (
    <section
      id="top"
      className="identity container-x"
      data-testid={HOME.identityTerminal}
      data-step={state.frame}
      data-mode={state.mode}
    >
      <h1 className="sr-only">{`${PROFILE.name} — ${PROFILE.handle}`}</h1>
      <p className="sr-only">{t("hero.tagline")}</p>

      <div className="identity-term" onClick={final ? undefined : skip}>
        <TerminalWindow title="zsh" path="~/eminwux" className="identity-win">
          <div className="identity-stage" aria-hidden="true">
            <Prompt cmd={state.cmd}>
              {state.frame < 1 && <span className="caret identity-cmd-caret" />}
            </Prompt>

            <div ref={lineRef} className={lineClass}>{letters}</div>

            <div className="identity-note">
              {state.note === "irc" && <># {t("hero.ircComment")}</>}
              {state.note === "aka" && (
                <># {PROFILE.name} · {t("hero.aka")} <span className="identity-nick">{NICK}</span></>
              )}
            </div>

            <div className="identity-tagline">
              <Prompt cmd="echo $TAGLINE" />
              <div className="str">&quot;{t("hero.tagline")}&quot;</div>
            </div>
          </div>

          <div className="identity-controls">
            {!final ? (
              <button
                key="control"
                type="button"
                className="identity-btn focus-ring"
                data-testid={HOME.identitySkip}
                onClick={(e) => { e.stopPropagation(); skip(); }}
              >
                {t("hero.skip")} <span aria-hidden="true">↵</span>
              </button>
            ) : (
              <button
                key="control"
                type="button"
                className="identity-btn focus-ring"
                data-testid={HOME.identityReplay}
                aria-label={t("hero.replay")}
                onClick={(e) => { e.stopPropagation(); play(); }}
              >
                <span className="prompt-arrow">$</span>{" "}
                <span className="prompt-cmd">!!</span>{" "}
                <span className="identity-btn-hint">↻ {t("hero.replay")}</span>
              </button>
            )}
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

export default IdentityTerminal;
