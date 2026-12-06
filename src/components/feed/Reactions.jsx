import React from "react";

const REACTIONS = [
  { type: "understand", label: "I understand" },
  { type: "alone", label: "Not alone" },
  { type: "feel", label: "Feel this" },
];

export function Reactions({ post, reacted, onReact }) {
  return (
    <div className="reactions" role="group" aria-label="Reactions">
      {REACTIONS.map((r) => {
        const on = reacted === r.type;
        return (
          <button
            type="button"
            key={r.type}
            className="react"
            aria-pressed={on}
            onClick={() => onReact(post.id, r.type)}
          >
            {r.label} <span className="count">{post.reactions?.[r.type] || 0}</span>
          </button>
        );
      })}
    </div>
  );
}
