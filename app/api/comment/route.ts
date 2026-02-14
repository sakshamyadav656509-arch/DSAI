import { NextRequest, NextResponse } from "next/server";
import { addComment } from "@/lib/store";

export async function POST(request: NextRequest) {
  const { seedId, body } = await request.json();
  const comments = addComment(seedId, body);
  if (!comments) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ comments });
}
