import React from "react";

// The name of a side, in the colour it has in the hero's identity line:
// Emiliano in --fg, inwx in --magenta, eminwux in --accent.
const SideHeader = ({ id, token, tone, subtitle }) => (
  <header className="side-head">
    <h2 id={id} className={`side-token t-${tone}`}>{token}</h2>
    <p className="side-sub">{subtitle}</p>
  </header>
);

export default SideHeader;
