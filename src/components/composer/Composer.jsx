import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";

export function Composer({ editing, draft, setDraft, category, setCategory, tags, setTags, onClose, onPublish, categories }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    const focusables = () => [...dialog.querySelectorAll("button:not([disabled]), textarea, input, select, [href]")];
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab") return;
      const items = focusables(); if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);
  const tooShort = draft.trim().length < 12;
  return (
    <div className="backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <section ref={dialogRef} className="dialog" role="dialog" aria-modal="true" aria-labelledby="composer-title">
        <div className="dialog-head">
          <div>
            <h2 id="composer-title">{editing ? "Edit your thought" : "Write something"}</h2>
            <p className="dialog-hint">No name, no profile. Write what feels true.</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close"><X size={20} /></button>
        </div>
        <label className="field" htmlFor="post-category">Space</label>
        <select id="post-category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.filter((c) => c !== "All").map((c) => <option key={c}>{c}</option>)}
        </select>
        <label className="field" htmlFor="thought">Your thought</label>
        <textarea id="thought" autoFocus maxLength={1200} value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Start anywhere. It doesn't have to be polished." rows={6} aria-describedby="thought-help" />
        <label className="field" htmlFor="post-tags">Tags <span>(optional, comma separated, up to 5)</span></label>
        <input id="post-tags" maxLength={100} value={tags} onChange={(e) => setTags(e.target.value)} placeholder="overthinking, friendship" />
        <div className="dialog-foot">
          <small id="thought-help">{tooShort ? "At least 12 characters. " : ""}{draft.length}/1200</small>
          <button type="button" className="btn primary" onClick={onPublish} disabled={tooShort}>{editing ? "Save changes" : "Share anonymously"}</button>
        </div>
        <p className="dialog-note">Please don't include identifying details about yourself or anyone else.</p>
      </section>
    </div>
  );
}
