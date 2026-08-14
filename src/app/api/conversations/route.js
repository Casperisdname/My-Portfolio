import { db } from "@/lib/db";
import { NextResponse } from "next/server";

// TEMPORARY: same placeholder until real auth exists.
const DEFAULT_USER_ID = "defc30f7-4915-4eb9-9343-1d6296cf10be";

export async function GET() {
  const conversations = await db.conversations.findMany({
    where: { user_id: DEFAULT_USER_ID },
    orderBy: { updated_at: "desc" },
    include: {
      messages: {
        orderBy: { created_at: "asc" },
        take: 1, // just the first message, to use as a label
      },
    },
  });

  const list = conversations
    .filter((c) => c.messages.length > 0) // hide empty conversations nobody actually used
    .map((c) => ({
      id: c.id,
      label: c.messages[0]?.content.slice(0, 40) || "New chat",
      updated_at: c.updated_at,
    }));

  return NextResponse.json(list);
}
