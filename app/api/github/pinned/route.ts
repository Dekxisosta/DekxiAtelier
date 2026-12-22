import { NextResponse } from "next/server";
import { getPinnedRepos } from "@shared/api/github-pinned";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return NextResponse.json(await getPinnedRepos());
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
