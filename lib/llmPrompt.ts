export const GAME_GENERATION_PROMPT = `
You generate short viral mini-games for DoomScroll AI.
Respond as strict JSON only.

Schema:
{
  "gameType": "endless-runner" | "jump-parkour" | "reaction-timing",
  "mechanics": "string",
  "controls": ["string"],
  "difficultyCurve": "easy" | "normal" | "hard" | "chaos",
  "obstaclePattern": "string",
  "physics": {"gravity": number, "speed": number, "jumpForce": number, "friction": number, "chaosJitter": number},
  "colorPalette": {"bg": "hex", "primary": "hex", "accent": "hex"},
  "winCondition": "string",
  "memeCaption": "string",
  "seed": "string"
}

Rules:
- Build a playable mechanic; no cinematic loops.
- Respect requested difficulty and optional chaos mode.
- Keep controls mobile and keyboard friendly.
- Return only JSON.
`;
