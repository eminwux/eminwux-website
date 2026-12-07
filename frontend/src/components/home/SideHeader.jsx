import React from "react";

// A section name, in the colour it has in the hero's identity line
// (eminwux in --accent).
const SideHeader = ({ id, token, tone }) => (
  <header className="side-head">
    <h2 id={id} className={`side-token t-${tone}`}>{token}</h2>
  </header>
);

export default SideHeader;
