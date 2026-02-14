import { FeedFilter, FeedItem } from "@/lib/types";
import { generateGameConfig } from "@/lib/gameGenerator";

const db = new Map<string, FeedItem>();
const profile = {
  mySeeds: new Set<string>(),
  liked: new Set<string>(),
  saved: new Set<string>(),
  stats: new Map<string, { playedMs: number; skips: number; sessions: number }>()
};

const newId = () => Math.random().toString(36).slice(2, 10);

export async function seedFeed(count = 12): Promise<void> {
  if (db.size) return;
  for (let i = 0; i < count; i += 1) {
    const seed = `seed-${i + 1}-${Date.now().toString(36)}`;
    const category = i % 5 === 0 ? "trending" : i % 7 === 0 ? "chaos" : "home";
    const config = await generateGameConfig(seed, category === "chaos");
    db.set(seed, {
      id: newId(),
      title: `${config.gameType.replace("-", " ")} // ${config.obstaclePattern}`,
      category,
      seedId: seed,
      views: 400 + i * 70,
      likes: 10 + i,
      dislikes: i % 3,
      saved: false,
      liked: false,
      disliked: false,
      comments: [
        {
          id: newId(),
          author: "scroll_goblin",
          body: config.memeCaption,
          createdAt: new Date().toISOString()
        }
      ],
      createdAt: new Date().toISOString(),
      config
    });
  }
}

export function buildFeed(filter: FeedFilter, q?: string): FeedItem[] {
  const all = [...db.values()];
  const byFilter = all.filter((item) => {
    if (filter === "home") return item.category !== "chaos";
    if (filter === "trending") return item.category === "trending";
    if (filter === "chaos") return true;
    if (filter === "my-seeds") return profile.mySeeds.has(item.seedId);
    if (filter === "liked") return profile.liked.has(item.seedId);
    return true;
  });

  return byFilter.filter((item) => {
    if (!q) return true;
    return (
      item.seedId.toLowerCase().includes(q.toLowerCase()) ||
      item.config.gameType.toLowerCase().includes(q.toLowerCase())
    );
  });
}

export function mutateReaction(seedId: string, type: "like" | "dislike" | "save") {
  const item = db.get(seedId);
  if (!item) return null;
  if (type === "like") {
    item.liked = !item.liked;
    item.likes += item.liked ? 1 : -1;
    if (item.liked) profile.liked.add(seedId);
    else profile.liked.delete(seedId);
  }
  if (type === "dislike") {
    item.disliked = !item.disliked;
    item.dislikes += item.disliked ? 1 : -1;
  }
  if (type === "save") {
    item.saved = !item.saved;
    if (item.saved) profile.saved.add(seedId);
    else profile.saved.delete(seedId);
  }
  profile.mySeeds.add(seedId);
  return item;
}

export function addComment(seedId: string, body: string) {
  const item = db.get(seedId);
  if (!item) return null;
  item.comments.push({
    id: newId(),
    author: "you",
    body,
    createdAt: new Date().toISOString()
  });
  return item.comments;
}

export function track(seedId: string, playedMs: number, skipped: boolean) {
  const base = profile.stats.get(seedId) ?? { playedMs: 0, skips: 0, sessions: 0 };
  base.playedMs += playedMs;
  base.sessions += 1;
  if (skipped) base.skips += 1;
  profile.stats.set(seedId, base);
}
