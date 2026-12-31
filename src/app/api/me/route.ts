import { NextResponse } from "next/server";
import { getCurrentProfile } from "@/lib/profile";

export async function GET() {
  const profile = await getCurrentProfile();
  return NextResponse.json(
    { role: profile?.role ?? null },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
