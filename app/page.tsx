"use client";

import { useCallback, useEffect, useReducer, useState } from "react";
import { FeedCard } from "@/components/FeedCard";
import { MemeCard } from "@/components/MemeCard";
import { MobileNav, Sidebar } from "@/components/Sidebar";
import { TopNav } from "@/components/TopNav";
import { UploadModal } from "@/components/UploadModal";
import { FeedEntry, FeedFilter, isMeme } from "@/lib/types";

type State = { filter: FeedFilter; query: string; items: FeedEntry[]; loading: boolean };
type Action =
  | { type: "SET_FILTER"; payload: FeedFilter }
  | { type: "SET_QUERY"; payload: string }
  | { type: "SET_ITEMS"; payload: FeedEntry[] }
  | { type: "SET_LOADING"; payload: boolean };

const reducer = (state: State, action: Action): State => {
  if (action.type === "SET_FILTER") return { ...state, filter: action.payload };
  if (action.type === "SET_QUERY") return { ...state, query: action.payload };
  if (action.type === "SET_ITEMS") return { ...state, items: action.payload };
  if (action.type === "SET_LOADING") return { ...state, loading: action.payload };
  return state;
};

export default function HomePage() {
  const [state, dispatch] = useReducer(reducer, {
    filter: "home",
    query: "",
    items: [],
    loading: true
  });
  const [uploadOpen, setUploadOpen] = useState(false);

  const load = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    const params = new URLSearchParams({ filter: state.filter, q: state.query });
    const res = await fetch(`/api/feed?${params.toString()}`);
    const data = await res.json();
    dispatch({ type: "SET_ITEMS", payload: data.items });
    dispatch({ type: "SET_LOADING", payload: false });
  }, [state.filter, state.query]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <main className="min-h-screen bg-ytbg pb-16 md:pb-0">
      <TopNav
        onSearch={(q) => dispatch({ type: "SET_QUERY", payload: q })}
        onOpenUpload={() => setUploadOpen(true)}
      />

      <div className="flex">
        <Sidebar active={state.filter} onChange={(f) => dispatch({ type: "SET_FILTER", payload: f })} />
        <section className="mx-auto w-full max-w-3xl p-3 md:p-5 space-y-4 md:space-y-6 feed-snap md:[scroll-snap-type:none]">
          {state.loading && <p className="text-zinc-400">Loading generated games...</p>}
          {state.items.map((item) =>
            isMeme(item) ? (
              <MemeCard key={item.id} item={item} />
            ) : (
              <div key={item.id} className="min-h-[90vh] md:min-h-0">
                <FeedCard item={item} onRefresh={load} />
              </div>
            )
          )}
        </section>
      </div>

      <UploadModal open={uploadOpen} onClose={() => setUploadOpen(false)} onGenerated={load} />
      <MobileNav active={state.filter} onChange={(f) => dispatch({ type: "SET_FILTER", payload: f })} />
    </main>
  );
}
