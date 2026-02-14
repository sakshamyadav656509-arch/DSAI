"use client";

import { FeedFilter } from "@/lib/types";

const tabs: { key: FeedFilter; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "trending", label: "Trending" },
  { key: "chaos", label: "Chaos Mode" },
  { key: "my-seeds", label: "My Seeds" },
  { key: "liked", label: "Liked Games" }
];

export function Sidebar({ active, onChange }: { active: FeedFilter; onChange: (v: FeedFilter) => void }) {
  return (
    <aside className="hidden md:flex md:w-56 md:flex-col gap-1 p-3 border-r border-ytsubtle sticky top-16 h-[calc(100vh-64px)]">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`rounded-xl px-3 py-2 text-left ${active === tab.key ? "bg-ytsubtle" : "hover:bg-ytsubtle/60"}`}
        >
          {tab.label}
        </button>
      ))}
    </aside>
  );
}

export function MobileNav({ active, onChange }: { active: FeedFilter; onChange: (v: FeedFilter) => void }) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-ytpanel border-t border-ytsubtle z-50 grid grid-cols-5 text-xs">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          onClick={() => onChange(tab.key)}
          className={`p-2 ${active === tab.key ? "text-cyan-300" : "text-zinc-300"}`}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}
