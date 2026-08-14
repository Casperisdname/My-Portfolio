"use client";

import { useEffect, useRef, useState } from "react";

export default function AppShell() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [navOpen, setNavOpen] = useState(false);
  const [todayOpen, setTodayOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [thinking, setThinking] = useState(false);
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [memories, setMemories] = useState([]);
  const [memoriesOpen, setMemoriesOpen] = useState(false);

  const fetchTasks = () => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => {
        setTasks(data);
        setLoading(false);
      });
  };

  const fetchConversationList = () => {
    fetch("/api/conversations")
      .then((res) => res.json())
      .then(setConversations);
  };

  const fetchMemories = () => {
    fetch("/api/memories")
      .then((res) => res.json())
      .then(setMemories);
  };

  const loadConversation = (id) => {
    fetch(`/api/chat?conversationId=${id}`)
      .then((res) => res.json())
      .then((data) => {
        setMessages(data.messages || []);
        setConversationId(data.conversationId || null);
        setNavOpen(false);
      });
  };

  useEffect(() => {
    fetchTasks();
    fetchConversationList();
    fetchMemories();

    fetch("/api/chat")
      .then((res) => res.json())
      .then((data) => {
        setMessages(data.messages || []);
        setConversationId(data.conversationId || null);
      });
  }, []);

  const sendMessage = async (text) => {
    const newMessages = [...messages, { role: "user", content: text }];
    setMessages(newMessages);
    setThinking(true);

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages, conversationId }),
    });
    const data = await res.json();

    setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    setThinking(false);
    if (data.conversationId) setConversationId(data.conversationId);

    if (data.taskCreated) fetchTasks();
    if (data.memoryProposed) fetchMemories();
    fetchConversationList();
  };

  const newChat = () => {
    setMessages([]);
    setConversationId(null);
    setNavOpen(false);
  };

  const confirmMemory = async (id) => {
    await fetch(`/api/memories/${id}`, { method: "PATCH" });
    fetchMemories();
  };

  const rejectMemory = async (id) => {
    await fetch(`/api/memories/${id}`, { method: "DELETE" });
    fetchMemories();
  };

  const pendingCount = memories.filter((m) => !m.confirmed).length;

  return (
    <div className="h-screen flex relative overflow-hidden">
      <Sidebar
        navOpen={navOpen}
        onClose={() => setNavOpen(false)}
        onNewChat={newChat}
        conversations={conversations}
        activeId={conversationId}
        onSelectConversation={loadConversation}
        pendingCount={pendingCount}
        onOpenMemories={() => {
          setMemoriesOpen(true);
          setNavOpen(false);
        }}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <TopBar
          onMenuClick={() => setNavOpen(true)}
          onTodayClick={() => setTodayOpen(true)}
        />
        <ChatBody messages={messages} thinking={thinking} />
        <InputBar onSend={sendMessage} thinking={thinking} />
      </div>
      <SidePanel
        tasks={tasks}
        loading={loading}
        open={todayOpen}
        onClose={() => setTodayOpen(false)}
      />
      <StatusBar
        thinking={thinking}
        memoryCount={memories.filter((m) => m.confirmed).length}
      />
      {memoriesOpen && (
        <MemoriesPanel
          memories={memories}
          onClose={() => setMemoriesOpen(false)}
          onConfirm={confirmMemory}
          onReject={rejectMemory}
        />
      )}
    </div>
  );
}

const NAV_ITEMS = [
  {
    key: "chat",
    label: "Chat",
    icon: (
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    ),
  },
  {
    key: "projects",
    label: "Projects",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </>
    ),
  },
  {
    key: "tasks",
    label: "Tasks",
    icon: (
      <>
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </>
    ),
  },
  {
    key: "memories",
    label: "Memories",
    icon: (
      <>
        <path d="M12 20h9" />
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
      </>
    ),
  },
];

function Sidebar({
  navOpen,
  onClose,
  onNewChat,
  conversations,
  activeId,
  onSelectConversation,
  pendingCount,
  onOpenMemories,
}) {
  return (
    <>
      {navOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      <div
        className={`w-[200px] h-full border-r border-line bg-surface flex flex-col pt-5 px-3
          fixed md:static top-0 left-0 z-50 transition-transform duration-200
          ${navOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="flex items-center justify-between px-2 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-accent text-white flex items-center justify-center font-display font-bold text-xs">
              A
            </div>
            <span className="font-display font-semibold text-[13.5px]">
              AYOMIDE
            </span>
          </div>
          <button onClick={onClose} className="md:hidden text-muted p-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <button
          onClick={onNewChat}
          className="flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] text-muted hover:bg-accent-soft hover:text-accent mb-3 border border-line flex-shrink-0"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-4 h-4 flex-shrink-0"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
          New chat
        </button>

        <div className="flex flex-col gap-1 flex-shrink-0">
          {NAV_ITEMS.map((item) => (
            <div
              key={item.key}
              onClick={item.key === "memories" ? onOpenMemories : undefined}
              className={`flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-lg text-[13px] cursor-pointer ${
                item.key === "chat"
                  ? "bg-accent-soft text-accent font-medium"
                  : "text-muted hover:text-ink"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="w-4 h-4 flex-shrink-0"
                >
                  {item.icon}
                </svg>
                {item.label}
              </div>
              {item.key === "memories" && pendingCount > 0 && (
                <span className="w-4 h-4 rounded-full bg-accent text-white text-[9px] flex items-center justify-center font-mono">
                  {pendingCount}
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="text-[10px] tracking-wider uppercase text-muted mt-5 mb-2 px-2.5 flex-shrink-0">
          Recent
        </div>
        <div className="flex flex-col gap-0.5 overflow-y-auto min-h-0">
          {conversations.length === 0 && (
            <div className="text-xs text-muted px-2.5 py-1">
              No conversations yet.
            </div>
          )}
          {conversations.map((c) => (
            <button
              key={c.id}
              onClick={() => onSelectConversation(c.id)}
              className={`text-left px-2.5 py-1.5 rounded-lg text-[12px] truncate ${
                c.id === activeId
                  ? "bg-accent-soft text-accent"
                  : "text-muted hover:bg-accent-soft hover:text-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

function TopBar({ onMenuClick, onTodayClick }) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
  return (
    <div className="h-14 border-b border-line flex items-center justify-between px-4 md:px-6 flex-shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="md:hidden text-muted p-1">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path d="M3 12h18M3 6h18M3 18h18" />
          </svg>
        </button>
        <div>
          <div className="text-[14.5px] font-semibold">Today</div>
          <div className="text-[11px] font-mono text-muted mt-px">{today}</div>
        </div>
      </div>
      <button onClick={onTodayClick} className="lg:hidden text-muted p-1">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>
    </div>
  );
}

function ChatBody({ messages, thinking }) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 overflow-y-auto px-4 md:px-6 pt-9 pb-5 flex flex-col items-center">
        <div className="max-w-[480px] text-center mt-10 md:mt-16">
          <h1 className="font-display text-[22px] md:text-[26px] font-semibold mb-2">
            Where do you want to pick up?
          </h1>
          <p className="text-[13.5px] text-muted leading-relaxed">
            Vault X is mid-build. Ask what&apos;s open, review code, or just
            tell me where you left off.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 flex flex-col gap-4">
      <div className="max-w-[560px] w-full mx-auto flex flex-col gap-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] px-3.5 py-2.5 rounded-xl text-[13.5px] leading-relaxed ${
                m.role === "user"
                  ? "bg-accent text-white"
                  : "bg-accent-soft text-ink"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}
        {thinking && (
          <div className="flex justify-start">
            <div className="px-3.5 py-2.5 rounded-xl bg-accent-soft text-muted text-[13.5px] font-mono">
              thinking…
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

function InputBar({ onSend, thinking }) {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (!value.trim() || thinking) return;
    onSend(value.trim());
    setValue("");
  };

  return (
    <div className="px-4 md:px-6 pt-4 pb-6 flex justify-center flex-shrink-0">
      <div className="w-full max-w-[560px] border border-line rounded-xl bg-surface px-3.5 py-3 flex items-center justify-between text-[13.5px]">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          placeholder="Ask AYOMIDE…"
          disabled={thinking}
          className="flex-1 min-w-0 bg-transparent outline-none text-ink placeholder:text-muted disabled:opacity-50"
        />
        <button
          onClick={handleSubmit}
          disabled={thinking}
          className="w-[26px] h-[26px] rounded-[7px] bg-accent flex items-center justify-center flex-shrink-0 ml-2 disabled:opacity-50"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            className="w-[13px] h-[13px]"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function SidePanel({ tasks, loading, open, onClose }) {
  const project = tasks[0]?.projects;
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <div
        className={`w-[260px] border-l border-line bg-surface px-[18px] py-5 overflow-y-auto
          fixed lg:static top-0 right-0 h-full z-50 transition-transform duration-200
          ${open ? "translate-x-0" : "translate-x-full"} lg:translate-x-0`}
      >
        <div className="flex items-center justify-between mb-3.5">
          <div className="text-[10.5px] tracking-wider uppercase text-muted">
            Current focus
          </div>
          <button onClick={onClose} className="lg:hidden text-muted p-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        {project && (
          <div className="border border-line rounded-[10px] px-[13px] py-3 mb-6">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[13px] font-semibold">{project.name}</span>
              <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-accent-soft text-accent">
                {project.current_milestone}
              </span>
            </div>
            <div className="text-[11px] text-muted mb-2.5">
              {project.description}
            </div>
            <div className="w-full h-1.5 bg-line rounded-full overflow-hidden mb-1.5">
              <div
                className="h-full bg-accent rounded-full"
                style={{ width: `${project.progress_percent}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[10.5px]">
              <span className="text-accent font-mono">
                {project.progress_percent}%
              </span>
              <span className="text-muted">On track</span>
            </div>
          </div>
        )}
        <div className="text-[10.5px] tracking-wider uppercase text-muted mb-3">
          Open tasks
        </div>
        <div className="border border-line rounded-[10px] px-[13px]">
          {loading && <div className="text-xs text-muted py-2">Loading…</div>}
          {!loading && tasks.length === 0 && (
            <div className="text-xs text-muted py-2">Nothing open.</div>
          )}
          {tasks.map((t, i) => (
            <div
              key={t.id}
              className={`flex items-center gap-2 text-xs py-[7px] ${i < tasks.length - 1 ? "border-b border-line" : ""}`}
            >
              <span className="w-[5px] h-[5px] rounded-full bg-muted flex-shrink-0" />
              {t.title}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function StatusBar({ thinking, memoryCount }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-[34px] border-t border-line bg-surface flex items-center justify-between px-4 text-[11.5px] font-mono text-muted z-30">
      <span>
        <span
          className="inline-block w-1.5 h-1.5 rounded-full bg-accent mr-[7px]"
          style={{ animation: "pulse 2.4s ease-in-out infinite" }}
        />
        <span className="hidden sm:inline">
          AYOMIDE v0.1 · {thinking ? "thinking" : "idle"}
        </span>
        <span className="sm:hidden">v0.1</span>
      </span>
      <span>
        <span className="hidden sm:inline">
          memory: {memoryCount} · context: —
        </span>
        <span
          className="inline-block w-[6px] h-[12px] bg-accent ml-0.5 align-[-2px]"
          style={{ animation: "blink 1s steps(1) infinite" }}
        />
      </span>
    </div>
  );
}

function MemoriesPanel({ memories, onClose, onConfirm, onReject }) {
  const pending = memories.filter((m) => !m.confirmed);
  const confirmed = memories.filter((m) => m.confirmed);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
      <div className="fixed inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-surface rounded-2xl border border-line w-full max-w-[480px] max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between px-5 py-4 border-b border-line flex-shrink-0">
          <span className="font-display font-semibold text-[15px]">
            Memories
          </span>
          <button onClick={onClose} className="text-muted p-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-4">
          {pending.length > 0 && (
            <>
              <div className="text-[10.5px] tracking-wider uppercase text-muted mb-2.5">
                Pending approval ({pending.length})
              </div>
              <div className="flex flex-col gap-2 mb-6">
                {pending.map((m) => (
                  <div
                    key={m.id}
                    className="border border-line rounded-[10px] px-3.5 py-3"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[9.5px] font-mono px-1.5 py-0.5 rounded bg-accent-soft text-accent uppercase">
                        {m.type}
                      </span>
                    </div>
                    <div className="text-[13px] text-ink mb-3 leading-relaxed">
                      {m.content}
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onConfirm(m.id)}
                        className="flex-1 bg-accent text-white text-[12px] py-1.5 rounded-lg font-medium"
                      >
                        Confirm
                      </button>
                      <button
                        onClick={() => onReject(m.id)}
                        className="flex-1 border border-line text-muted text-[12px] py-1.5 rounded-lg"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="text-[10.5px] tracking-wider uppercase text-muted mb-2.5">
            Confirmed ({confirmed.length})
          </div>
          {confirmed.length === 0 && (
            <div className="text-xs text-muted">Nothing confirmed yet.</div>
          )}
          <div className="flex flex-col gap-2">
            {confirmed.map((m) => (
              <div
                key={m.id}
                className="flex items-start justify-between gap-2 px-3.5 py-2.5 border border-line rounded-[10px]"
              >
                <div className="flex-1">
                  <span className="text-[9px] font-mono text-muted uppercase mr-1.5">
                    {m.type}
                  </span>
                  <span className="text-[12.5px] text-ink">{m.content}</span>
                </div>
                <button
                  onClick={() => onReject(m.id)}
                  className="text-muted text-[11px] flex-shrink-0"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
