import React from "react";
import { ArrowLeft, Bookmark, Copy } from "lucide-react";
import { PostMeta } from "../feed/PostMeta";
import { Reactions } from "../feed/Reactions";
import { OwnerActions } from "../feed/OwnerActions";
import CommentSection from "../../components/CommentSection";

export function PostDetail({ post, detailLoading, onBack, onReact, userReaction, reactions, isSaved, onSave, onShare, onReport, onEdit, onDelete, comments, onAddComment, onDeleteComment, authorLabel, currentUid }) {
  return (
    <section className="detail">
      {detailLoading && <p className="muted">Loading thought…</p>}
      {!detailLoading && (
        <>
          <button type="button" className="back" onClick={onBack}>
            <ArrowLeft size={16} aria-hidden="true" /> Back to the feed
          </button>
          <h1>Anonymous thought</h1>
          <article className="post" style={{ borderBottom: 0 }}>
            <div className="post-top">
              <PostMeta post={post} />
              <OwnerActions post={post} onEdit={onEdit} onDelete={onDelete} onReport={onReport} />
            </div>
            <p className="post-text">{post.text}</p>
            {!!post.tags?.length && (
              <div className="post-tags">
                {post.tags.map((tag) => <span key={tag}>#{tag}</span>)}
              </div>
            )}
            <div className="post-foot">
              <Reactions post={{ ...post, reactions }} reacted={userReaction} onReact={onReact} />
              <div className="acts">
                <button
                  type="button"
                  className="act"
                  aria-pressed={isSaved}
                  onClick={onSave}
                >
                  <Bookmark size={16} aria-hidden="true" fill={isSaved ? "currentColor" : "none"} />
                  {isSaved ? "Saved" : "Save"}
                </button>
                <button type="button" className="act" onClick={() => onShare(post.id)}>
                  <Copy size={16} aria-hidden="true" /> Copy link
                </button>
              </div>
            </div>
          </article>
          {!post.owner && (
            <CommentSection
              postId={post.id}
              authorLabel={authorLabel}
              uid={currentUid}
              initialComments={comments}
            />
          )}
        </>
      )}
    </section>
  );
}
