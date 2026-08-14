import { db } from "@/lib/db";
import { NextResponse } from "next/server";

// TEMPORARY: hardcoded until real auth exists (v1 is single-user).
// Replace this with the logged-in user's id once auth is wired up.
const DEFAULT_USER_ID = "defc30f7-4915-4eb9-9343-1d6296cf10be";

export async function GET() {
  const tasks = await db.tasks.findMany({
    where: { status: { not: "done" } },
    orderBy: { due_date: "asc" },
    include: { projects: true },
  });

  return NextResponse.json(tasks);
}

export async function POST(request) {
  const body = await request.json();

  if (!body.title || !body.title.trim()) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const task = await db.tasks.create({
    data: {
      user_id: DEFAULT_USER_ID,
      title: body.title.trim(),
      priority: body.priority || "medium",
      due_date: body.due_date ? new Date(body.due_date) : null,
      project_id: body.project_id || null,
    },
    include: { projects: true },
  });

  return NextResponse.json(task, { status: 201 });
}
