import { db } from "@/lib/db";
import { NextResponse } from "next/server";

// Confirm a pending memory
export async function PATCH(request, { params }) {
  const { id } = await params;
  const memory = await db.memories.update({
    where: { id },
    data: { confirmed: true },
  });
  return NextResponse.json(memory);
}

// Reject/delete a pending (or confirmed) memory
export async function DELETE(request, { params }) {
  const { id } = await params;
  await db.memories.delete({ where: { id } });
  return NextResponse.json({ success: true });
}
