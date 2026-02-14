import { z } from "zod";

export const gameConfigSchema = z.object({
  gameType: z.enum(["endless-runner", "jump-parkour", "reaction-timing"]),
  mechanics: z.string().min(8),
  controls: z.array(z.string()).min(1),
  difficultyCurve: z.enum(["easy", "normal", "hard", "chaos"]),
  obstaclePattern: z.string().min(4),
  physics: z.object({
    gravity: z.number().positive(),
    speed: z.number().positive(),
    jumpForce: z.number().optional(),
    friction: z.number().optional(),
    chaosJitter: z.number().optional()
  }),
  colorPalette: z.object({
    bg: z.string(),
    primary: z.string(),
    accent: z.string()
  }),
  winCondition: z.string().min(4),
  memeCaption: z.string().min(4),
  seed: z.string().min(6)
});

export type ParsedGameConfig = z.infer<typeof gameConfigSchema>;
