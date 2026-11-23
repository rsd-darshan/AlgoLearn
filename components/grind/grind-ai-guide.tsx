"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, Loader2, AlertCircle, User, History, Trash2, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatSession {
  id: string;
  createdAt: number;
  preview: string;
  messages: Message[];
}

const STORAGE_KEY = (slug: string) => `grind-ai-history:${slug}`;
const MAX_SESSIONS = 20;

function loadSessions(slug: string): ChatSession[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY(slug)) ?? "[]");
  } catch {
    return [];
  }
}

function saveSessions(slug: string, sessions: ChatSession[]) {
  localStorage.setItem(STORAGE_KEY(slug), JSON.stringify(sessions.slice(0, MAX_SESSIONS)));
}

function TypingMessage({ content }: { content: string }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  const idx = useRef(0);

  useEffect(() => {
    idx.current = 0;
    setDisplayed("");
    setDone(false);
    const id = setInterval(() => {
      idx.current += 2;
      setDisplayed(content.slice(0, idx.current));
      if (idx.current >= content.length) {
        clearInterval(id);
        setDone(true);
      }
    }, 8);
    return () => clearInterval(id);
  }, [content]);

  return (
    <AIMarkdown content={done ? content : displayed} />
  );
}

function AIMarkdown({ content }: { content: string }) {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none leading-relaxed text-sm
      [&_code]:rounded [&_code]:bg-muted [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-xs [&_code]:font-mono
      [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:p-3 [&_pre_code]:bg-transparent [&_pre_code]:p-0
      [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-0.5
      [&_strong]:font-semibold [&_p]:mb-2 [&_p:last-child]:mb-0">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
    </div>
  );
}

export function GrindAIGuide({
  slug,
  problemName,
  approachName,
}: {
  slug: string;
  problemName: string;
  approachName: string;
}) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [animatingIdx, setAnimatingIdx] = useState<number | null>(null);
  const [showHistory, setShowHistory] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    setSessions(loadSessions(slug));
  }, [slug]);

  function startNewChat() {
    setMessages([]);
    setActiveSessionId(null);
    setError(null);
    setAnimatingIdx(null);
    setShowHistory(false);
  }

  function loadSession(session: ChatSession) {
    setMessages(session.messages);
    setActiveSessionId(session.id);
    setError(null);
    setAnimatingIdx(null);
    setShowHistory(false);
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
  }

  function deleteSession(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    const updated = sessions.filter((s) => s.id !== id);
    setSessions(updated);
    saveSessions(slug, updated);
    if (activeSessionId === id) startNewChat();
  }

  async function send() {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setError(null);

    const newMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages(newMessages);

    setLoading(true);
    try {
      const res = await fetch("/api/grind-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages, problemName, approachName }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        setError(data.error ?? "Something went wrong");
      } else {
        const updated = [...newMessages, { role: "assistant" as const, content: data.reply }];
        setMessages(updated);
        setAnimatingIdx(updated.length - 1);
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 50);

        // Persist to localStorage
        const sessionId = activeSessionId ?? `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const preview = text.length > 60 ? text.slice(0, 60) + "…" : text;
        const session: ChatSession = { id: sessionId, createdAt: Date.now(), preview, messages: updated };
        const existing = sessions.filter((s) => s.id !== sessionId);
        const newSessions = [session, ...existing];
        setSessions(newSessions);
        saveSessions(slug, newSessions);
        setActiveSessionId(sessionId);
      }
    } catch {
      setError("Network error — check your connection");
    } finally {
      setLoading(false);
    }
  }

  const starters = [
    `How do I start solving this with ${approachName}?`,
    "Why does this approach work here?",
    "What's the time complexity and why?",
    "What edge cases should I think about?",
  ];

  return (
    <section className="border-b border-border/60 py-8" id="ai-guide">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Bot className="size-5 text-primary" />
          <h2 className="text-lg font-semibold">AI Learning Guide</h2>
        </div>
        <div className="flex items-center gap-2">
          {sessions.length > 0 && (
            <button
              onClick={() => setShowHistory(!showHistory)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors",
                showHistory && "bg-muted text-foreground"
              )}
            >
              <History className="size-3.5" />
              History
              <span className="rounded-full bg-primary/10 px-1.5 py-0.5 text-[10px] font-medium text-primary">
                {sessions.length}
              </span>
            </button>
          )}
          {messages.length > 0 && (
            <button
              onClick={startNewChat}
              className="flex items-center gap-1.5 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              + New chat
            </button>
          )}
        </div>
      </div>

      {/* History panel */}
      {showHistory && (
        <div className="mb-4 rounded-xl border border-border bg-card/50 divide-y divide-border/60">
          <div className="flex items-center justify-between px-4 py-2.5">
            <span className="text-xs font-medium text-muted-foreground">Past conversations</span>
            <button onClick={() => setShowHistory(false)} className="text-muted-foreground hover:text-foreground">
              <X className="size-3.5" />
            </button>
          </div>
          {sessions.map((session) => (
            <button
              key={session.id}
              onClick={() => loadSession(session)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-muted/40 transition-colors group",
                activeSessionId === session.id && "bg-primary/5"
              )}
            >
              <Bot className="size-4 shrink-0 text-muted-foreground" />
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm text-foreground">{session.preview}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {new Date(session.createdAt).toLocaleDateString(undefined, {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {" · "}
                  {Math.floor(session.messages.length / 2)} exchange{Math.floor(session.messages.length / 2) !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <span
                  onClick={(e) => deleteSession(session.id, e)}
                  className="rounded p-1 hover:bg-destructive/10 hover:text-destructive text-muted-foreground"
                >
                  <Trash2 className="size-3.5" />
                </span>
                <ChevronRight className="size-3.5 text-muted-foreground" />
              </div>
            </button>
          ))}
        </div>
      )}

      <p className="mb-4 text-sm text-muted-foreground">
        Ask anything about <span className="font-medium text-foreground">{problemName}</span>. The
        guide nudges you toward the answer rather than giving it away.
      </p>

      <div className="rounded-xl border border-border bg-card/50">
        {/* Chat messages */}
        <div className="max-h-[480px] min-h-[120px] overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center gap-3 py-4 text-center">
              <Bot className="size-8 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground">
                Start by asking a question, or pick one below.
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-1">
                {starters.map((s) => (
                  <button
                    key={s}
                    onClick={() => setInput(s)}
                    className="rounded-full border border-border bg-muted/30 px-3 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={cn(
                "flex gap-2.5",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <Bot className="mt-1 size-4 shrink-0 text-primary" />
              )}
              <div
                className={cn(
                  "max-w-[90%] rounded-xl px-3.5 py-2.5 text-sm",
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "border border-border bg-muted/30 text-foreground"
                )}
              >
                {msg.role === "user" ? (
                  <span className="leading-relaxed">{msg.content}</span>
                ) : animatingIdx === i ? (
                  <TypingMessage content={msg.content} />
                ) : (
                  <AIMarkdown content={msg.content} />
                )}
              </div>
              {msg.role === "user" && (
                <User className="mt-1 size-4 shrink-0 text-muted-foreground" />
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-2.5 justify-start">
              <Bot className="mt-1 size-4 shrink-0 text-primary" />
              <div className="rounded-xl border border-border bg-muted/30 px-3.5 py-2.5">
                <div className="flex gap-1 items-center h-4">
                  <span className="size-1.5 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:0ms]" />
                  <span className="size-1.5 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:150ms]" />
                  <span className="size-1.5 rounded-full bg-muted-foreground/50 animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-xs text-destructive">
              <AlertCircle className="size-3.5 shrink-0" />
              {error}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input area */}
        <div className="flex gap-2 border-t border-border p-3">
          <input
            className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20"
            placeholder="Ask about this problem..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && send()}
            disabled={loading}
          />
          <Button size="sm" onClick={send} disabled={loading || !input.trim()} className="gap-1.5">
            {loading ? <Loader2 className="size-3.5 animate-spin" /> : <Send className="size-3.5" />}
            Ask
          </Button>
        </div>
      </div>
    </section>
  );
}
