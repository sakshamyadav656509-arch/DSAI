import { NextRequest, NextResponse } from "next/server";
import { generateGameConfig } from "@/lib/gameGenerator";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const prompt = body?.prompt?.toString() ?? "chaos neon runner";
  const seed = `custom-${prompt.replace(/\s+/g, "-").slice(0, 24)}-${Date.now().toString(36)}`;
  const chaos = /chaos|broken|absurd|wild/i.test(prompt);
  const config = await generateGameConfig(seed, chaos);

  return NextResponse.json({
    title: `${prompt.slice(0, 30)} :: ${config.gameType}`,
    seed,
    config
  });
}
