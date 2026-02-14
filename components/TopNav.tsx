"use client";

import { FormEvent, useState } from "react";
import { Icon } from "@/components/icons";

interface Props {
  onSearch: (q: string) => void;
  onOpenUpload: () => void;
}

export function TopNav({ onSearch, onOpenUpload }: Props) {
  const [q, setQ] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch(q);
  };

  return (
    <header className="sticky top-0 z-50 flex items-center gap-3 bg-ytbg/95 p-3 backdrop-blur border-b border-ytsubtle">
      <div className="font-bold text-lg">DoomScroll AI</div>
      <form onSubmit={submit} className="flex-1 flex">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search by seed or game type"
          className="w-full rounded-l-full bg-ytsubtle px-4 py-2 text-sm outline-none"
        />
        <button className="rounded-r-full bg-ytsubtle px-4" type="submit" aria-label="search">
          <Icon path="M21 21l-4.35-4.35M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14z" />
        </button>
      </form>
      <button onClick={onOpenUpload} className="rounded-full bg-ytsubtle px-3 py-2 text-sm">Upload</button>
      <button className="rounded-full bg-purple-600 px-3 py-2 text-sm">Profile ▾</button>
    </header>
  );
}
