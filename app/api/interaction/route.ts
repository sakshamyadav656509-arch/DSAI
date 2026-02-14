import { NextRequest, NextResponse } from "next/server";
import { mutateReaction, track } from "@/lib/store";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { seedId, type, playedMs, skipped } = body;

  if (type === "track") {
    track(seedId, playedMs ?? 0, Boolean(skipped));
    return NextResponse.json({ ok: true });
  }

  const item = mutateReaction(seedId, type);
  if (!item) return NextResponse.json({ error: "not found" }, { status: 404 });

  return NextResponse.json({ item });
}
