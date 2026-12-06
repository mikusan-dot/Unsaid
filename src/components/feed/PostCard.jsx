import React from "react";
import { MessageCircle, Bookmark } from "lucide-react";
import { PostMeta } from "./PostMeta";
import { OwnerActions } from "./OwnerActions";
import { Reactions } from "./Reactions";

export function PostCard({ post, reacted, isSaved, onReact, onSave, onOpen, onReport, onEdit, onDelete }) {
  return (
    <article className="post">
      <div className="post-top">
        <PostMeta post={post} />
        <OwnerActions post={post} onEdit={onEdit} onDelete={onDelete} onReport={onReport} />
      </div>
      <button type="button" className="post-open" onClick={onOpen} aria-label="Open thought">
        <span className="post-text">{post.text}</span>
      </button>
      {!!post.tags?.length && (
        <div className="post-tags">
          {post.tags.map((tag) => <span key={tag}>#{tag}</span>)}
        </div>
      )}
      <div className="post-foot">
        <Reactions post={post} reacted={reacted} onReact={onReact} />
        <div className="acts">
          <button
            type="button"
            className="act"
            onClick={onOpen}
            aria-label={`Open thought, ${post.comments || 0} responses`}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span className="count">{post.comments || 0}</span>
          </button>
          <button
            type="button"
            className="act"
            aria-pressed={isSaved}
            onClick={onSave}
          >
            <Bookmark size={16} aria-hidden="true" fill={isSaved ? "currentColor" : "none"} />
            {isSaved ? "Saved" : "Save"}
          </button>
        </div>
      </div>
    </article>
  );
}
