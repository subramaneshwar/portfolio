'use client';
import { useState, useRef, useEffect } from 'react';
import { RESUME_TEXT } from '@/lib/resume';

interface Message {
  role: 'bot' | 'user';
  text: string;
}

const SUGGESTIONS = [
  { label: 'India Running?', q: 'Tell me about India Running' },
  { label: 'Backend stack?', q: "What's his backend stack?" },
  { label: '~2s loads?', q: 'How did he get 2s page loads?' },
  { label: 'Available?', q: 'Is he available for hire?' },
];

const FALLBACKS: [RegExp, string][] = [
  [/india running/i, "India Running is an end-to-end race event platform serving 1 lakh+ runners with dynamic registration, Razorpay payments, and a DIY form builder for 100+ events."],
  [/spolo/i, "Spolo is a two-sided SaaS for 50+ venues — booking platform + ops dashboard, with ~2s SSR loads and Redis/Bull notification pipelines."],
  [/stack|tech/i, "React, Next.js SSR/SSG, NestJS, PostgreSQL + TypeORM, Redis + Bull, TypeScript. Uses Claude Code."],
  [/available|hire/i, "Yes — open to full-stack / frontend-heavy roles. Reach out at subramaneshwar.reddy@gmail.com."],
];

function getFallback(q: string): string {
  for (const [pattern, answer] of FALLBACKS) {
    if (pattern.test(q)) return answer;
  }
  return 'Ping him at subramaneshwar.reddy@gmail.com.';
}

export default function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: "Hey — I'm a small AI trained on Subramanyam's resume. Ask me about his work, stack, or a specific project." },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [messages, loading]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  async function ask(q: string) {
    if (!q.trim()) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: q, resumeText: RESUME_TEXT }),
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'bot', text: data.answer || "I couldn't generate a response — try rephrasing?" }]);
    } catch {
      setMessages((prev) => [...prev, { role: 'bot', text: 'Chat service unavailable. But here\'s a quick fact: ' + getFallback(q) }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={`chat-panel ${open ? 'expanded' : 'collapsed'}`} id="chat">
      <div className="chat-head" id="chat-head" onClick={() => setOpen((v) => !v)}>
        <div className="chat-title"><span className="chat-dot"></span> Ask the Portfolio</div>
        <button className="chat-toggle" id="chat-toggle">{open ? '−' : '+'}</button>
      </div>
      <div className="chat-body" id="chat-body" ref={bodyRef}>
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.role === 'bot' && <div className="avatar">{'// SR · AI'}</div>}
            <div className="text">{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="msg bot">
            <div className="avatar">{'// SR · AI'}</div>
            <div className="text">
              <span className="typing"><span></span><span></span><span></span></span>
            </div>
          </div>
        )}
      </div>
      <div className="chat-suggestions" id="chat-sug">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.q}
            className="chip-sug"
            data-q={s.q}
            onClick={() => { if (!open) setOpen(true); ask(s.q); }}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="chat-input">
        <input
          id="chat-input-el"
          ref={inputRef}
          type="text"
          placeholder="Ask anything about my work…"
          autoComplete="off"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') ask(input); }}
        />
        <button id="chat-send" data-hover="" onClick={() => ask(input)}>→</button>
      </div>
    </div>
  );
}
