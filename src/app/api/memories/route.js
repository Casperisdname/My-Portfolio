import { db } from "@/lib/db";
import { NextResponse } from "next/server";

const DEFAULT_USER_ID = "defc30f7-4915-4eb9-9343-1d6296cf10be";

export async function GET() {
  const memories = await db.memories.findMany({
    where: { user_id: DEFAULT_USER_ID },
    orderBy: { created_at: "desc" },
  });

  return NextResponse.json(memories);
}
