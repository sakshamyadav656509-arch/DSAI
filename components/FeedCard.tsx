"use client";

import { useEffect, useRef, useState } from "react";
import { FeedItem } from "@/lib/types";
import { GameEngine } from "@/components/GameEngine";

export function FeedCard({ item, onRefresh }: { item: FeedItem; onRefresh: () => Promise<void> }) {
  const [openComments, setOpenComments] = useState(false);
  const [comment, setComment] = useState("");
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { threshold: 0.6 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (active) startedAt.current = Date.now();
    if (!active) {
      fetch("/api/interaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seedId: item.seedId, type: "track", playedMs: Date.now() - startedAt.current, skipped: true })
      });
    }
  }, [active, item.seedId]);

  const react = async (type: "like" | "dislike" | "save") => {
    await fetch("/api/interaction", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seedId: item.seedId, type })
    });
    await onRefresh();
  };

  const share = async () => {
    await navigator.clipboard.writeText(`${location.origin}?seed=${item.seedId}`);
    alert("Seed link copied");
  };

  const addComment = async () => {
    if (!comment.trim()) return;
    await fetch("/api/comment", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ seedId: item.seedId, body: comment })
    });
    setComment("");
    await onRefresh();
  };

  return (
    <article ref={ref} className="bg-ytpanel rounded-2xl p-3 md:p-4 space-y-3 md:min-h-[420px]">
      <h3 className="font-semibold">{item.title}</h3>
      <GameEngine config={item.config} active={active} />
      <div className="text-xs text-zinc-400">{item.views.toLocaleString()} views · Seed {item.seedId}</div>
      <div className="flex flex-wrap gap-2 text-sm">
        <button onClick={() => react("like")} className="bg-ytsubtle rounded-full px-3 py-1">👍 {item.likes}</button>
        <button onClick={() => react("dislike")} className="bg-ytsubtle rounded-full px-3 py-1">👎 {item.dislikes}</button>
        <button onClick={() => setOpenComments((v) => !v)} className="bg-ytsubtle rounded-full px-3 py-1">💬 {item.comments.length}</button>
        <button onClick={share} className="bg-ytsubtle rounded-full px-3 py-1">🔗 Share</button>
        <button onClick={() => react("save")} className="bg-ytsubtle rounded-full px-3 py-1">💾 {item.saved ? "Saved" : "Save"}</button>
      </div>
      {openComments && (
        <section className="bg-ytsubtle rounded-xl p-2 space-y-2">
          {item.comments.map((c) => (
            <p key={c.id} className="text-sm"><span className="text-zinc-400">@{c.author}</span> {c.body}</p>
          ))}
          <div className="flex gap-2">
            <input value={comment} onChange={(e) => setComment(e.target.value)} className="flex-1 rounded bg-black/40 px-2 py-1 text-sm" placeholder="Write comment" />
            <button onClick={addComment} className="bg-cyan-700 rounded px-3">Post</button>
          </div>
        </section>
      )}
    </article>
  );
}
