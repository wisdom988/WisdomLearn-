import React, {useEffect, useRef, useState} from 'react';
import {Bot, Copy, Check, Loader2, Send, Trash2, WifiOff} from 'lucide-react';
import {CLASSES, SUBJECTS} from '../data/subjects';
import type {ClassLevel, SubjectId} from '../types';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface TutorViewProps {
  defaultClass: ClassLevel;
  prefillQuestion?: string;
  isOnline: boolean;
  onClearPrefill: () => void;
}

const STARTER_PROMPTS = [
  'Solve 2x² - 5x - 3 = 0 step by step',
  'Explain photosynthesis like I am preparing for WAEC',
  'What is the difference between speed and velocity?',
  'Explain titration calculations with an example',
];

export const TutorView: React.FC<TutorViewProps> = ({
  defaultClass,
  prefillQuestion,
  isOnline,
  onClearPrefill,
}) => {
  const [classLevel, setClassLevel] = useState<ClassLevel>(defaultClass);
  const [subject, setSubject] = useState<SubjectId>('mathematics');
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefillQuestion) {
      setInput(prefillQuestion);
      onClearPrefill();
    }
  }, [prefillQuestion, onClearPrefill]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({behavior: 'smooth'});
  }, [messages, loading]);

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    if (!isOnline) {
      setError('You are offline right now. Connect to the internet to use Ask AI Tutor — your lessons and quizzes still work offline.');
      return;
    }

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const subjectLabel = SUBJECTS.find((s) => s.id === subject)?.name ?? 'General';
      const response = await fetch('/api/tutor', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          question: trimmed,
          classLevel,
          subject: subjectLabel,
          history: messages.slice(-6).map((m) => ({role: m.role, text: m.text})),
        }),
      });

      const data = (await response.json()) as {answer?: string; error?: string};
      if (!response.ok || !data.answer) {
        throw new Error(data.error || 'Could not reach the AI Tutor right now. Please try again.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: data.answer!,
        },
      ]);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong while contacting the tutor.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-8">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-emerald-900 text-white">
        <div className="grid sm:grid-cols-12 items-stretch">
          <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <p className="text-xs font-medium text-amber-300">Powered by Gemini AI · Step-by-step teacher</p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold">Ask AI Tutor</h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
              Type any school question from Math, Physics, Chemistry, Biology, English, or Basic Science and get clear step-by-step help like a friendly Nigerian teacher.
            </p>
          </div>
          <div className="sm:col-span-5 hidden sm:block relative bg-emerald-800">
            <img
              src="/src/assets/images/tutor_banner_1798091465228.jpg"
              alt="Science and mathematics textbook illustration"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        </div>
      </section>

      {!isOnline && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-start gap-3 text-amber-900 text-sm">
          <WifiOff className="w-5 h-5 shrink-0 mt-0.5" />
          <p>
            <strong>Offline right now:</strong> Ask AI Tutor needs mobile data or Wi-Fi. All lesson notes and quizzes remain available offline.
          </p>
        </div>
      )}

      {/* Context Selectors */}
      <div className="grid grid-cols-2 sm:flex sm:items-center gap-3">
        <label className="flex-1 text-xs font-semibold text-slate-600">
          Your class
          <select
            value={classLevel}
            onChange={(e) => setClassLevel(e.target.value as ClassLevel)}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-600"
          >
            {CLASSES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex-1 text-xs font-semibold text-slate-600">
          Subject
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value as SubjectId)}
            className="mt-1 w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3 text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-600"
          >
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </label>

        {messages.length > 0 && (
          <button
            onClick={() => {
              setMessages([]);
              setError(null);
            }}
            className="col-span-2 sm:col-span-1 sm:mt-5 min-h-[44px] px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <Trash2 className="w-4 h-4" />
            Clear chat
          </button>
        )}
      </div>

      {/* Starter Questions */}
      {messages.length === 0 && (
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-500">Try asking:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => void askQuestion(prompt)}
                className="min-h-[48px] rounded-xl border border-slate-200 bg-white hover:border-emerald-400 hover:bg-emerald-50/50 px-4 py-3 text-left text-sm font-medium text-slate-800 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Conversation Area */}
      <div className="space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[92%] sm:max-w-[82%] rounded-2xl p-4 sm:p-5 ${
                msg.role === 'user'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-white border border-slate-200 text-slate-800 shadow-xs'
              }`}
            >
              {msg.role === 'model' && (
                <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                    <Bot className="w-4 h-4" />
                    WisdomLearn Teacher
                  </span>
                  <button
                    onClick={() => void handleCopy(msg.id, msg.text)}
                    className="min-h-[32px] px-2 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 inline-flex items-center gap-1 transition-colors"
                  >
                    {copiedId === msg.id ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    {copiedId === msg.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}
              <div className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
                {msg.text}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-600 inline-flex items-center gap-2.5 shadow-xs">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
              Teacher is writing a clear step-by-step explanation...
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
            {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Question Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void askQuestion(input);
        }}
        className="flex flex-col sm:flex-row gap-2.5 pt-2"
      >
        <textarea
          rows={2}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              void askQuestion(input);
            }
          }}
          placeholder="Type your school question here (e.g., How do I balance Fe + O₂ → Fe₂O₃?)..."
          className="flex-1 rounded-2xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-600/20 resize-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="min-h-[52px] sm:min-h-0 sm:px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          Ask Teacher
        </button>
      </form>
    </div>
  );
};
