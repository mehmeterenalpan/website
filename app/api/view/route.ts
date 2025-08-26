import { NextResponse } from "next/server";
import { incrView } from "@/lib/upstash";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug") || "";
  if (!slug) {
    return NextResponse.json({ ok: false, error: "missing slug" }, { status: 400 });
  }
  const key = `views:${slug}`;
  const count = await incrView(key);
  return NextResponse.json({ ok: true, count });
}
