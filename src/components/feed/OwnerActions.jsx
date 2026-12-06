import React from "react";
import { Pencil, Trash2, Flag } from "lucide-react";

export function OwnerActions({ post, onEdit, onDelete, onReport }) {
  return (
    <div className="acts">
      {post.owner && (
        <>
          <button
            type="button"
            className="icon-btn compact"
            title="Edit"
            aria-label="Edit your thought"
            onClick={onEdit}
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn compact"
            title="Delete"
            aria-label="Delete your thought"
            onClick={onDelete}
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </>
      )}
      <button
        type="button"
        className="icon-btn compact"
        title="Report"
        aria-label="Report this thought"
        onClick={onReport}
      >
        <Flag size={16} aria-hidden="true" />
      </button>
    </div>
  );
}
