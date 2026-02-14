import { gameConfigSchema } from "@/lib/validation";
import { GameConfig, GameType } from "@/lib/types";

const types: GameType[] = ["endless-runner", "jump-parkour", "reaction-timing"];

const pick = <T,>(arr: T[], seedNum: number) => arr[seedNum % arr.length];

const hash = (str: string) =>
  str.split("").reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) % 1_000_003, 7);

export async function generateGameConfig(seed: string, chaosMode = false): Promise<GameConfig> {
  const seedNum = hash(seed);
  const gameType = pick(types, seedNum);
  const difficulty = chaosMode ? "chaos" : (["easy", "normal", "hard"] as const)[seedNum % 3];

  const payload = {
    gameType,
    mechanics: `${gameType} generated from seed ${seed}. Dodge and survive for score milestones.`,
    controls: ["Tap/Click", "Space", "ArrowUp"],
    difficultyCurve: difficulty,
    obstaclePattern: seedNum % 2 ? "staggered spikes" : "pulse walls",
    physics: {
      gravity: 0.8 + (seedNum % 6) * 0.04,
      speed: 2.2 + (seedNum % 9) * 0.2,
      jumpForce: 11 + (seedNum % 4),
      friction: 0.87,
      chaosJitter: chaosMode ? 0.7 : 0
    },
    colorPalette: {
      bg: chaosMode ? "#1a001a" : "#101820",
      primary: seedNum % 2 ? "#00d4ff" : "#9b5de5",
      accent: seedNum % 2 ? "#ffdd00" : "#f15bb5"
    },
    winCondition: "Reach 25 points without crashing.",
    memeCaption: `POV: your ${gameType} run after one "last scroll"`,
    seed
  };

  return gameConfigSchema.parse(payload);
}
