import { NextRequest, NextResponse } from "next/server";
import { buildFeed, seedFeed } from "@/lib/store";
import { FeedEntry, FeedFilter } from "@/lib/types";

function memeFactory(index: number): FeedEntry {
  return {
    id: `meme-${index}-${Date.now()}`,
    type: "meme",
    caption: `Brainrot break #${index}: when your jump key becomes a philosophy major`,
    shareUrl: `https://doomscroll.ai/meme/${index}`
  };
}

export async function GET(request: NextRequest) {
  await seedFeed();
  const { searchParams } = new URL(request.url);
  const filter = (searchParams.get("filter") ?? "home") as FeedFilter;
  const q = searchParams.get("q") ?? undefined;

  const feed = buildFeed(filter, q);
  const merged: FeedEntry[] = [];
  feed.forEach((item, idx) => {
    merged.push(item);
    if ((idx + 1) % 3 === 0) merged.push(memeFactory(idx + 1));
  });

  return NextResponse.json({ items: merged });
}
