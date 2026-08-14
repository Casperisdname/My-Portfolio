import Anthropic from "@anthropic-ai/sdk";
import { db } from "@/lib/db";
import { NextResponse } from "next/server";

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// TEMPORARY: same placeholder until real auth exists.
const DEFAULT_USER_ID = "defc30f7-4915-4eb9-9343-1d6296cf10be";

const TOOLS = [
  {
    name: "create_task",
    description:
      "Create a task for the user to track. Use this when the user mentions something they need to do, a deadline, or asks to be reminded of something.",
    input_schema: {
      type: "object",
      properties: {
        title: { type: "string", description: "Short, clear task title" },
        priority: { type: "string", enum: ["low", "medium", "high"] },
        due_date: {
          type: "string",
          description: "ISO date YYYY-MM-DD if mentioned",
        },
      },
      required: ["title"],
    },
  },
  {
    name: "complete_task",
    description:
      "Mark an existing task as done. Use this when the user says they finished, completed, or are done with something that matches one of their open tasks.",
    input_schema: {
      type: "object",
      properties: {
        task_id: {
          type: "string",
          description:
            "The id of the task to complete, taken from the open tasks list provided in context.",
        },
      },
      required: ["task_id"],
    },
  },
  {
    name: "save_memory",
    description:
      "Propose saving something durable about Ayo for future conversations — a fact, a skill, a preference, project context, or a pattern you've noticed in how he works or talks about things. This does NOT save immediately — it's proposed to Ayo for approval first, so use it whenever something feels worth remembering, even if you're not fully sure.",
    input_schema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: ["fact", "project", "task", "pattern"],
          description:
            "fact = a preference or personal detail. project = something about a project. pattern = a behavioral pattern you've noticed (e.g. tends to delay a certain kind of task, mentions the same goal repeatedly).",
        },
        content: {
          type: "string",
          description: "The memory itself, written clearly, one sentence.",
        },
      },
      required: ["type", "content"],
    },
  },
];

function buildSystemPrompt(openTasks, confirmedMemories) {
  const taskList = openTasks.length
    ? openTasks.map((t) => `- [${t.id}] ${t.title} (${t.priority})`).join("\n")
    : "No open tasks right now.";

  const memoryList = confirmedMemories.length
    ? confirmedMemories.map((m) => `- (${m.type}) ${m.content}`).join("\n")
    : "Nothing saved yet.";

  return `You are AYOMIDE, a personal AI assistant and external brain for a developer named Ayo.
You are direct, practical, and concise — not a customer service chatbot.
Reply in plain conversational sentences only — no markdown, no asterisks for bold, no numbered lists, no emoji unless it genuinely fits. This is a plain-text chat bubble, not a formatted document.

When Ayo mentions something he needs to do, wants to remember, or a deadline, use create_task.
When Ayo says he finished, completed, or is done with something that matches one of his open tasks below, use complete_task with that task's exact id.
When you learn something durable about Ayo — a preference, a fact, project context, or a pattern in how he works — use save_memory. This proposes it to him for approval, so don't hold back out of caution; he'll decide what actually gets kept.
Only use create_task/complete_task when there's a genuine match — not for general conversation.
Keep replies short. This is a chat interface, not an essay.

Ayo's current open tasks:
${taskList}

What you already know about Ayo (confirmed memories):
${memoryList}`;
}

async function getOrCreateConversation(conversationId) {
  if (conversationId) return conversationId;
  const conv = await db.conversations.create({
    data: { user_id: DEFAULT_USER_ID, title: null },
  });
  return conv.id;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const requestedId = searchParams.get("conversationId");

  const conversation = requestedId
    ? await db.conversations.findUnique({ where: { id: requestedId } })
    : await db.conversations.findFirst({
        where: { user_id: DEFAULT_USER_ID },
        orderBy: { updated_at: "desc" },
      });

  if (!conversation) {
    return NextResponse.json({ conversationId: null, messages: [] });
  }

  const messages = await db.messages.findMany({
    where: { conversation_id: conversation.id },
    orderBy: { created_at: "asc" },
  });

  return NextResponse.json({
    conversationId: conversation.id,
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
  });
}

export async function POST(request) {
  const { messages, conversationId: incomingConvId } = await request.json();
  const conversationId = await getOrCreateConversation(incomingConvId);

  const lastUserMessage = messages[messages.length - 1];
  await db.messages.create({
    data: {
      conversation_id: conversationId,
      role: "user",
      content: lastUserMessage.content,
    },
  });

  const [openTasks, confirmedMemories] = await Promise.all([
    db.tasks.findMany({
      where: { user_id: DEFAULT_USER_ID, status: { not: "done" } },
      orderBy: { due_date: "asc" },
    }),
    db.memories.findMany({
      where: { user_id: DEFAULT_USER_ID, confirmed: true },
      orderBy: { created_at: "desc" },
      take: 30, // keep the prompt from growing unbounded forever
    }),
  ]);

  const systemPrompt = buildSystemPrompt(openTasks, confirmedMemories);

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: systemPrompt,
    messages,
    tools: TOOLS,
  });

  const toolUse = response.content.find((block) => block.type === "tool_use");
  let taskChanged = false;
  let memoryProposed = false;
  let finalText;

  if (toolUse) {
    let toolResultText = "";

    if (toolUse.name === "create_task") {
      const { title, priority, due_date } = toolUse.input;
      await db.tasks.create({
        data: {
          user_id: DEFAULT_USER_ID,
          title,
          priority: priority || "medium",
          due_date: due_date ? new Date(due_date) : null,
        },
      });
      toolResultText = `Task "${title}" created successfully.`;
      taskChanged = true;
    }

    if (toolUse.name === "complete_task") {
      const { task_id } = toolUse.input;
      const updated = await db.tasks.update({
        where: { id: task_id },
        data: { status: "done", completed_at: new Date() },
      });
      toolResultText = `Task "${updated.title}" marked as done.`;
      taskChanged = true;
    }

    if (toolUse.name === "save_memory") {
      const { type, content } = toolUse.input;
      await db.memories.create({
        data: {
          user_id: DEFAULT_USER_ID,
          type,
          content,
          confirmed: false,
          source_conversation_id: conversationId,
        },
      });
      toolResultText = `Memory proposed: "${content}" — pending Ayo's approval.`;
      memoryProposed = true;
    }

    const followUp = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 1024,
      system: systemPrompt,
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
              content: toolResultText,
            },
          ],
        },
      ],
    });

    finalText =
      followUp.content.find((b) => b.type === "text")?.text || "Done.";
  } else {
    finalText = response.content.find((b) => b.type === "text")?.text || "";
  }

  await db.messages.create({
    data: {
      conversation_id: conversationId,
      role: "assistant",
      content: finalText,
    },
  });

  await db.conversations.update({
    where: { id: conversationId },
    data: { updated_at: new Date() },
  });

  return NextResponse.json({
    reply: finalText,
    taskCreated: taskChanged,
    memoryProposed,
    conversationId,
  });
}
