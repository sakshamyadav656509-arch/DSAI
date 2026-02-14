export type GameType = "endless-runner" | "jump-parkour" | "reaction-timing";

export type FeedFilter = "home" | "trending" | "chaos" | "my-seeds" | "liked";

export interface GameConfig {
  gameType: GameType;
  mechanics: string;
  controls: string[];
  difficultyCurve: "easy" | "normal" | "hard" | "chaos";
  obstaclePattern: string;
  physics: {
    gravity: number;
    speed: number;
    jumpForce?: number;
    friction?: number;
    chaosJitter?: number;
  };
  colorPalette: {
    bg: string;
    primary: string;
    accent: string;
  };
  winCondition: string;
  memeCaption: string;
  seed: string;
}

export interface FeedItem {
  id: string;
  title: string;
  category: "home" | "trending" | "chaos";
  seedId: string;
  views: number;
  likes: number;
  dislikes: number;
  saved: boolean;
  liked: boolean;
  disliked: boolean;
  comments: CommentItem[];
  createdAt: string;
  config: GameConfig;
}

export interface CommentItem {
  id: string;
  author: string;
  body: string;
  createdAt: string;
}

export interface MemeItem {
  id: string;
  type: "meme";
  caption: string;
  shareUrl: string;
}

export type FeedEntry = FeedItem | MemeItem;

export const isMeme = (item: FeedEntry): item is MemeItem => "type" in item;
