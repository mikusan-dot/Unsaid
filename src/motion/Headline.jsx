import React from "react";

// Reveals a heading one word at a time. The text stays real text for screen readers and copying.
export default function Headline({ text }) {
  return <h1 className="headline">{text.split(" ").map((word, i) => (
    <React.Fragment key={`${i}-${word}`}>{i > 0 && " "}<span style={{ "--i": i }}>{word}</span></React.Fragment>
  ))}</h1>;
}
