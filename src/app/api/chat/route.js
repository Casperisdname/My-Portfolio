import Anthropic from "@anthropic-ai/sdk";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// TEMPORARY: same placeholder as the tasks route, until real auth exists.
const DEFAULT_USER_ID = "defc30f7-4915-4eb9-9343-1d6296cf10be";

const SYSTEM_PROMPT = `You are AYOMIDE, a personal AI assistant and external brain for a developer named Ayo.
You are direct, practical, and concise — not a customer service chatbot.
When Ayo mentions something he needs to do, wants to remember, or a deadline, use the create_task tool to save it.
Only use the tool when there's a genuine task or reminder — not for general conversation, questions, or venting.
If you're not sure whether something is a task, ask him rather than guessing.
Keep replies short. This is a chat interface, not an essay.`;

const TOOLS = [
  {
    name: "create_task",
    description:
      "Create a task for the user to track. Use this when the user mentions something they need to do, a deadline, or asks to be reminded of something.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Short, clear task title" },
        priority: {
          type: "string",
          enum: ["low", "medium", "high"],
          description: "How urgent this is. Default to medium if unclear.",
        },
        due_date: {
          type: "string",
          description:
            "ISO date (YYYY-MM-DD) if the user mentioned a deadline. Omit if none was mentioned.",
        },
      },
      required: ["title"],
    },
  },
];

export async function POST(request) {
  const { messages } = await request.json();

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages,
    tools: TOOLS,
  });

  // Check if Claude decided to use the tool
  const toolUse = response.content.find((block) => block.type === "tool_use");

  if (toolUse && toolUse.name === "create_task") {
    const { title, priority, due_date } = toolUse.input;

    await db.tasks.create({
      data: {
        user_id: DEFAULT_USER_ID,
        title,
        priority: priority || "medium",
        due_date: due_date || null,
      },
    });

    // Send the tool result back so Claude can give a natural confirmation reply
    const followUp = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      tools: TOOLS,
      messages: [
        ...messages,
        { role: "assistant", content: response.content },
        {
          role: "user",
          content: [
            {
              type: "tool_result",
              tool_use_id: toolUse.id,
              content: `Task "${title}" created successfully.`,
            },
          ],
        },
      ],
    });

    const finalText =
      followUp.content.find((b) => b.type === "text")?.text || "Done.";
    return NextResponse.json({ reply: finalText, taskCreated: true });
  }

  // No tool used — just a normal reply
  const text = response.content.find((b) => b.type === "text")?.text || "";
  return NextResponse.json({ reply: text, taskCreated: false });
}
