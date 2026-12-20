"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Bot, Send, Sparkles, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { api, endpoints } from "@/lib/api";

const suggestions = [
  "What is the best time to pre-order mango?",
  "How much rice should I buy for a family of four?",
  "How should I store ginger after delivery?",
  "What makes a harvest batch trustworthy?",
];

export function HarvestAssistant() {
  const { isAuthenticated } = useAuth();
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Salam! I know our crops, districts and harvest calendar. Ask me anything about pre-ordering a harvest.",
    },
  ]);
  const [busy, setBusy] = useState(false);

  const ask = async (text) => {
    const clean = String(text || "").trim();
    if (!clean || busy) return;
    if (!isAuthenticated) {
      toast.error("Sign in to chat with the harvest assistant");
      return;
    }

    setMessages((current) => [...current, { role: "user", text: clean }]);
    setQuestion("");
    setBusy(true);
    try {
      const data = await api(endpoints.assistant, {
        method: "POST",
        auth: true,
        body: { question: clean },
      });
      setMessages((current) => [
        ...current,
        { role: "assistant", text: data.answer || data.message || "I could not find an answer for that." },
      ]);
    } catch (error) {
      toast.error(error.message || "The assistant is unavailable right now");
      setMessages((current) => [
        ...current,
        { role: "assistant", text: "I hit a snag. Please try that question again." },
      ]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="text-center">
        <p className="eyebrow flex items-center justify-center gap-2"><Sparkles size={15} /> Powered by Gemini</p>
        <h1 className="section-title mt-4">Ask the harvest assistant</h1>
        <p className="mx-auto mt-4 max-w-2xl text-muted">
          Curious about a crop, a district or the pre-order process? The assistant answers
          using KrishiHaat&apos;s own harvest data and falls back to friendly local guidance.
        </p>
      </div>

      <div className="surface mt-10 overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line bg-cream/60 px-6 py-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-white"><Bot size={18} /></span>
          <div>
            <p className="text-sm font-semibold text-forest">KrishiHaat Assistant</p>
            <p className="text-xs text-muted">Grounded in our crops and harvest calendar</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Online
          </span>
        </div>

        <div className="flex h-[26rem] flex-col gap-4 overflow-y-auto bg-white px-5 py-6 sm:px-7">
          {messages.map((message, index) => (
            <div key={index} className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${message.role === "user" ? "bg-[#eaf2ea] text-leaf" : "bg-forest text-white"}`}>
                {message.role === "user" ? <UserRound size={16} /> : <Bot size={16} />}
              </span>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${message.role === "user" ? "bg-forest text-white" : "bg-cream text-ink"}`}>
                {message.text}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-white"><Bot size={16} /></span>
              <div className="rounded-2xl bg-cream px-4 py-3">
                <span className="flex gap-1">
                  {[0, 1, 2].map((dot) => <span key={dot} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" />)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="border-t border-line px-5 py-5">
          <div className="mb-4 flex flex-wrap gap-2">
            {suggestions.map((item) => (
              <button key={item} onClick={() => ask(item)} className="rounded-full border border-line bg-white px-3 py-1.5 text-xs text-muted transition hover:border-leaf hover:text-forest">
                {item}
              </button>
            ))}
          </div>
          <form onSubmit={(event) => { event.preventDefault(); ask(question); }} className="flex gap-3">
            <input
              className="field"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={isAuthenticated ? "Ask about crops, harvests or delivery…" : "Sign in to ask a question"}
              disabled={!isAuthenticated || busy}
              aria-label="Your question"
            />
            <button className="btn-primary !px-5" disabled={!isAuthenticated || busy || !question.trim()} aria-label="Send question">
              <Send size={17} />
            </button>
          </form>
          {!isAuthenticated && (
            <p className="mt-3 text-center text-xs text-muted">
              <Link href="/login?next=/ai" className="font-semibold text-leaf hover:underline">Sign in</Link> to start chatting.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
