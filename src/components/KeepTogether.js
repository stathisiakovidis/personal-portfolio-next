import React from "react";

// Keeps "word - word" pairs (e.g. "Developer - Associate") on one line so a
// line never starts with a dangling hyphen.
const PAIR = /(\S+ - \S+)/g;

const KeepTogether = ({ text }) =>
  text.split(PAIR).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );

export default KeepTogether;
