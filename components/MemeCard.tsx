"use client";

import { MemeItem } from "@/lib/types";

export function MemeCard({ item }: { item: MemeItem }) {
  const share = async () => {
    await navigator.clipboard.writeText(item.shareUrl);
    alert("Meme copied");
  };

  return (
    <article className="rounded-2xl p-6 bg-gradient-to-br from-fuchsia-700/40 to-cyan-700/40 border border-fuchsia-500/20">
      <p className="text-xs uppercase text-zinc-300">brainrot meme injection</p>
      <h4 className="text-xl font-semibold mt-2">{item.caption}</h4>
      <button onClick={share} className="mt-4 bg-black/30 rounded-full px-3 py-1">Share Meme</button>
    </article>
  );
}
