import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  Bot,
  Check,
  Clock,
  Copy,
  History,
  Loader2,
  MessageSquarePlus,
  RefreshCw,
  Search,
  Send,
  Trash2,
  WifiOff,
  X,
} from 'lucide-react';
import {CLASSES, SUBJECTS} from '../data/subjects';
import type {ClassLevel, SubjectId} from '../types';
import {getApiUrl} from '../utils/api';
import {cleanTutorPlainText, TutorMessageContent} from '../utils/tutorFormatting';
import {
  createChatId,
  deleteTutorSession,
  deriveSessionTitle,
  formatChatDateTime,
  formatMessageTime,
  loadTutorStore,
  sanitizeClassLevel,
  sanitizeSubjectId,
  saveTutorStore,
  searchTutorSessions,
  type TutorChatMessage,
  type TutorChatSession,
  type TutorStoreState,
  upsertTutorSession,
} from '../utils/tutorStorage';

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

const MAX_RETRIES = 3;
const RETRY_DELAYS_MS = [450, 1000, 1800];

const SUBJECT_NAME_MAP: Record<string, string> = Object.fromEntries(
  SUBJECTS.map((s) => [s.id, s.name])
);

function sleepWithAbort(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = window.setTimeout(() => {
      signal.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      window.clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal.addEventListener('abort', onAbort, {once: true});
  });
}

function isRetryableNetworkFailure(err: unknown, status?: number): boolean {
  if (err instanceof DOMException && err.name === 'AbortError') {
    return false;
  }
  if (typeof status === 'number') {
    return status === 502 || status === 503 || status === 504 || status === 408;
  }
  if (err instanceof TypeError) {
    return true;
  }
  const msg = err instanceof Error ? err.message.toLowerCase() : '';
  return (
    msg.includes('failed to fetch') ||
    msg.includes('network') ||
    msg.includes('load failed') ||
    msg.includes('connection') ||
    msg.includes('timeout')
  );
}

export const TutorView: React.FC<TutorViewProps> = ({
  defaultClass,
  prefillQuestion,
  isOnline,
  onClearPrefill,
}) => {
  const [initialStore] = useState<TutorStoreState>(() => loadTutorStore(defaultClass));
  const initialActive = initialStore.activeChatId
    ? initialStore.sessions.find((s) => s.id === initialStore.activeChatId) ?? null
    : null;

  const [store, setStore] = useState<TutorStoreState>(initialStore);
  const [activeChatId, setActiveChatId] = useState<string>(
    () => initialActive?.id ?? createChatId()
  );
  const [classLevel, setClassLevel] = useState<ClassLevel>(() =>
    sanitizeClassLevel(initialActive?.classLevel, defaultClass)
  );
  const [subject, setSubject] = useState<SubjectId>(() =>
    sanitizeSubjectId(initialActive?.subject, 'mathematics')
  );
  const [input, setInput] = useState<string>(() => initialActive?.draftInput ?? '');
  const [messages, setMessages] = useState<TutorChatMessage[]>(
    () => initialActive?.messages ?? []
  );

  const [showHistory, setShowHistory] = useState(false);
  const [historyQuery, setHistoryQuery] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [pendingChatId, setPendingChatId] = useState<string | null>(null);
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const storeRef = useRef<TutorStoreState>(store);
  const activeChatIdRef = useRef<string>(activeChatId);
  const abortControllerRef = useRef<AbortController | null>(null);

  storeRef.current = store;
  activeChatIdRef.current = activeChatId;

  const isGenerating = pendingChatId === activeChatId;

  useEffect(() => {
    if (prefillQuestion) {
      setInput(prefillQuestion);
      onClearPrefill();
    }
  }, [prefillQuestion, onClearPrefill]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  // Persist draft or context updates when an active chat already has messages (skip mid-stream)
  useEffect(() => {
    if (pendingChatId === activeChatId) {
      return;
    }
    const existing = storeRef.current.sessions.find((s) => s.id === activeChatId);
    if (!existing && messages.length === 0) {
      return;
    }
    const now = Date.now();
    const updatedSession: TutorChatSession = {
      id: activeChatId,
      title: existing?.title || deriveSessionTitle(messages),
      classLevel,
      subject,
      draftInput: input,
      messages,
      createdAt: existing?.createdAt ?? messages[0]?.createdAt ?? now,
      updatedAt: existing?.updatedAt ?? messages[messages.length - 1]?.createdAt ?? now,
    };
    const nextStore = upsertTutorSession(storeRef.current, updatedSession);
    storeRef.current = nextStore;
    setStore(nextStore);
    saveTutorStore(nextStore);
  }, [classLevel, subject, input, activeChatId, messages, pendingChatId]);

  useEffect(() => {
    if (messages.length > 0 || isGenerating) {
      bottomRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  }, [messages.length, isGenerating]);

  const filteredSessions = useMemo(
    () => searchTutorSessions(store.sessions, historyQuery, SUBJECT_NAME_MAP),
    [store.sessions, historyQuery]
  );

  const persistSessionSnapshot = (
    targetChatId: string,
    sessionClass: ClassLevel,
    sessionSubject: SubjectId,
    nextMessages: TutorChatMessage[],
    draft: string
  ) => {
    const existing = storeRef.current.sessions.find((s) => s.id === targetChatId);
    const now = Date.now();
    const session: TutorChatSession = {
      id: targetChatId,
      title: deriveSessionTitle(nextMessages),
      classLevel: sessionClass,
      subject: sessionSubject,
      draftInput: draft,
      messages: nextMessages,
      createdAt: existing?.createdAt ?? nextMessages[0]?.createdAt ?? now,
      updatedAt: now,
    };
    const nextStore = upsertTutorSession(storeRef.current, session);
    storeRef.current = nextStore;
    setStore(nextStore);
    saveTutorStore(nextStore);
  };

  const askQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;
    if (pendingChatId === activeChatId) return;

    if (!isOnline || (typeof navigator !== 'undefined' && navigator.onLine === false)) {
      setError(
        'You are offline right now. Connect to the internet to ask a new question — your saved chats, lessons, and quizzes still work offline.'
      );
      return;
    }

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const targetChatId = activeChatId;
    const targetClass = classLevel;
    const targetSubject = subject;
    const subjectLabel = SUBJECT_NAME_MAP[targetSubject] ?? 'General';
    const priorHistory = messages.slice(-6).map((m) => ({role: m.role, text: m.text}));

    setError(null);
    setLastFailedQuestion(null);
    setShowHistory(false);

    const userMsg: TutorChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
      createdAt: Date.now(),
    };
    const historyWithUser = [...messages, userMsg];
    setMessages(historyWithUser);
    setInput('');
    setPendingChatId(targetChatId);
    setStreamingMessageId(null);

    // Save immediately after user sends message
    persistSessionSnapshot(targetChatId, targetClass, targetSubject, historyWithUser, '');

    const modelMsgId = `m-${Date.now() + 1}`;
    let assembledAnswer = '';
    let hasReceivedFirstDelta = false;

    const syncModelText = (textSoFar: string, persistNow: boolean) => {
      const modelMsg: TutorChatMessage = {
        id: modelMsgId,
        role: 'model',
        text: textSoFar,
        createdAt: Date.now(),
      };
      const updated = [...historyWithUser, modelMsg];
      if (activeChatIdRef.current === targetChatId) {
        setMessages(updated);
      }
      if (persistNow) {
        persistSessionSnapshot(
          targetChatId,
          targetClass,
          targetSubject,
          updated,
          activeChatIdRef.current === targetChatId ? '' : input
        );
      }
    };

    try {
      let attempt = 0;
      let succeeded = false;
      let lastError: Error = new Error(
        'Unable to reach the AI Tutor right now. Please check your connection and try again.'
      );

      while (attempt <= MAX_RETRIES && !succeeded) {
        if (controller.signal.aborted) {
          return;
        }
        try {
          const response = await fetch(getApiUrl('/api/tutor'), {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'text/event-stream',
            },
            signal: controller.signal,
            body: JSON.stringify({
              question: trimmed,
              classLevel: targetClass,
              subject: subjectLabel,
              history: priorHistory,
              stream: true,
            }),
          });

          if (!response.ok) {
            let serverMsg = 'Could not reach the AI Tutor right now. Please try again.';
            try {
              const errData = (await response.json()) as {error?: string};
              if (errData?.error) serverMsg = errData.error;
            } catch {
              // Ignore JSON parse errors on error body
            }
            const httpErr = new Error(serverMsg);
            if (
              attempt < MAX_RETRIES &&
              !serverMsg.includes('GEMINI_API_KEY') &&
              isRetryableNetworkFailure(httpErr, response.status)
            ) {
              lastError = httpErr;
              await sleepWithAbort(RETRY_DELAYS_MS[attempt] ?? 1500, controller.signal);
              attempt += 1;
              continue;
            }
            throw httpErr;
          }

          const contentType = response.headers.get('content-type') || '';
          if (!contentType.includes('text/event-stream') || !response.body) {
            const data = (await response.json()) as {answer?: string; error?: string};
            if (!data.answer) {
              throw new Error(data.error || 'The AI Tutor returned an empty response.');
            }
            assembledAnswer = data.answer;
            hasReceivedFirstDelta = true;
            syncModelText(assembledAnswer, true);
            succeeded = true;
            break;
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';
          let streamDone = false;

          while (!streamDone) {
            const {value, done} = await reader.read();
            if (done) {
              break;
            }
            buffer += decoder.decode(value, {stream: true});
            const events = buffer.split('\n\n');
            buffer = events.pop() ?? '';

            for (const rawEvent of events) {
              const dataLines = rawEvent
                .split('\n')
                .filter((line) => line.startsWith('data:'))
                .map((line) => line.slice(5).trim());

              for (const jsonLine of dataLines) {
                if (!jsonLine) continue;
                let parsed: {delta?: string; done?: boolean; error?: string} | null = null;
                try {
                  parsed = JSON.parse(jsonLine) as {
                    delta?: string;
                    done?: boolean;
                    error?: string;
                  };
                } catch {
                  continue;
                }

                if (parsed.error) {
                  throw new Error(parsed.error);
                }
                if (typeof parsed.delta === 'string' && parsed.delta.length > 0) {
                  if (!hasReceivedFirstDelta) {
                    hasReceivedFirstDelta = true;
                    if (activeChatIdRef.current === targetChatId) {
                      setStreamingMessageId(modelMsgId);
                    }
                  }
                  assembledAnswer += parsed.delta;
                  syncModelText(assembledAnswer, false);
                }
                if (parsed.done) {
                  streamDone = true;
                }
              }
            }
          }

          if (!assembledAnswer.trim()) {
            throw new Error(
              'The AI Tutor returned an empty response. Please try rephrasing your question.'
            );
          }

          syncModelText(assembledAnswer.trim(), true);
          succeeded = true;
        } catch (err: unknown) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          const errObj =
            err instanceof Error
              ? err
              : new Error('Unable to reach the AI Tutor right now. Please try again.');
          lastError = errObj;

          // Only auto-retry if no response text has streamed yet
          if (!hasReceivedFirstDelta && attempt < MAX_RETRIES && isRetryableNetworkFailure(err)) {
            await sleepWithAbort(RETRY_DELAYS_MS[attempt] ?? 1500, controller.signal);
            attempt += 1;
            continue;
          }

          // If partial text streamed before disconnect, persist what arrived
          if (hasReceivedFirstDelta && assembledAnswer.trim().length > 0) {
            syncModelText(assembledAnswer.trim(), true);
          }
          throw errObj;
        }
      }

      if (!succeeded) {
        throw lastError;
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      if (activeChatIdRef.current === targetChatId) {
        const msg =
          err instanceof Error && err.message
            ? err.message
            : 'Could not reach the AI Tutor after 3 retries. Please check your internet connection and tap Try Again.';
        const lowerMessage = msg.toLowerCase();
        const isConnectionError =
          err instanceof TypeError ||
          ['failed to fetch', 'load failed', 'network', 'connection', 'timeout'].some((part) =>
            lowerMessage.includes(part)
          );
        const friendly = isConnectionError
          ? 'Could not connect to the AI Tutor API after 3 attempts. Check your internet connection, and ask the app administrator to verify the HTTPS VITE_API_BASE_URL and /api/tutor service.'
          : msg;
        setError(friendly);
        setLastFailedQuestion(trimmed);
      }
    } finally {
      if (abortControllerRef.current === controller) {
        abortControllerRef.current = null;
      }
      setPendingChatId((curr) => (curr === targetChatId ? null : curr));
      setStreamingMessageId((curr) => (curr === modelMsgId ? null : curr));
    }
  };

  const handleStartNewChat = () => {
    abortControllerRef.current?.abort();
    const freshId = createChatId();
    setActiveChatId(freshId);
    setMessages([]);
    setInput('');
    setError(null);
    setLastFailedQuestion(null);
    setPendingChatId(null);
    setStreamingMessageId(null);
    setShowHistory(false);
    setConfirmDeleteId(null);
    const nextStore: TutorStoreState = {
      ...storeRef.current,
      activeChatId: null,
    };
    storeRef.current = nextStore;
    setStore(nextStore);
    saveTutorStore(nextStore);
  };

  const handleOpenSavedChat = (session: TutorChatSession) => {
    if (pendingChatId && pendingChatId !== session.id) {
      abortControllerRef.current?.abort();
      setPendingChatId(null);
      setStreamingMessageId(null);
    }
    setActiveChatId(session.id);
    setClassLevel(sanitizeClassLevel(session.classLevel, defaultClass));
    setSubject(sanitizeSubjectId(session.subject, 'mathematics'));
    setMessages(session.messages);
    setInput(session.draftInput || '');
    setError(null);
    setLastFailedQuestion(null);
    setShowHistory(false);
    setConfirmDeleteId(null);

    const nextStore: TutorStoreState = {
      ...storeRef.current,
      activeChatId: session.id,
    };
    storeRef.current = nextStore;
    setStore(nextStore);
    saveTutorStore(nextStore);
  };

  const handleDeleteSavedChat = (sessionId: string) => {
    if (pendingChatId === sessionId) {
      abortControllerRef.current?.abort();
      setPendingChatId(null);
      setStreamingMessageId(null);
    }
    const nextStore = deleteTutorSession(storeRef.current, sessionId);
    storeRef.current = nextStore;
    setStore(nextStore);
    saveTutorStore(nextStore);
    setConfirmDeleteId(null);

    if (activeChatId === sessionId) {
      const freshId = createChatId();
      setActiveChatId(freshId);
      setMessages([]);
      setInput('');
      setError(null);
      setLastFailedQuestion(null);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(cleanTutorPlainText(text));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const showTypingBubble =
    isGenerating &&
    (!streamingMessageId || !messages.some((m) => m.id === streamingMessageId && m.text.length > 0));

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-8">
      {/* Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-emerald-900 text-white">
        <div className="grid sm:grid-cols-12 items-stretch">
          <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-center">
            <p className="text-xs font-medium text-amber-300">
              Fast Gemini Flash · Step-by-step teacher
            </p>
            <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold">Ask AI Tutor</h1>
            <p className="mt-2 text-sm sm:text-base text-emerald-100 leading-relaxed">
              Type any school question from Math, Physics, Chemistry, Biology, English, or Basic
              Science. Answers stream instantly and save automatically for offline reading.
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
            <strong>Offline right now:</strong> You can still open and read all your Past Chats
            below, plus all lessons and quizzes. Connect to data or Wi-Fi to ask a new question.
          </p>
        </div>
      )}

      {/* Context Selectors & History Controls */}
      <div className="space-y-3">
        <div className="grid grid-cols-2 sm:flex sm:items-end gap-2.5 sm:gap-3">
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

          <div className="col-span-2 sm:col-span-1 flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowHistory((prev) => !prev);
                setConfirmDeleteId(null);
              }}
              aria-expanded={showHistory}
              className={`flex-1 sm:flex-initial min-h-[44px] px-3.5 rounded-xl border text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                showHistory
                  ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                  : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
              }`}
            >
              <History className="w-4 h-4" />
              Past Chats
              {store.sessions.length > 0 && (
                <span className="px-1.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-xs font-bold tabular-nums">
                  {store.sessions.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleStartNewChat}
              className="flex-1 sm:flex-initial min-h-[44px] px-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <MessageSquarePlus className="w-4 h-4" />
              New Chat
            </button>
          </div>
        </div>

        {/* Past Chats / History Drawer */}
        {showHistory && (
          <section
            aria-label="Saved AI Tutor conversations"
            className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-slate-900">
                  Saved Chat History (Available Offline)
                </h2>
                <p className="text-xs text-slate-500">
                  Tap any conversation to read it offline or continue asking when online.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                aria-label="Close past chats"
                className="min-h-[36px] min-w-[36px] rounded-lg text-slate-500 hover:bg-slate-100 inline-flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {store.sessions.length > 0 && (
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={historyQuery}
                  onChange={(e) => setHistoryQuery(e.target.value)}
                  placeholder="Search past chats by topic, subject, or message..."
                  className="w-full min-h-[42px] rounded-xl border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-emerald-600"
                />
              </div>
            )}

            {store.sessions.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                No saved chats yet. Ask a question below and your conversations will be saved here
                automatically.
              </div>
            ) : filteredSessions.length === 0 ? (
              <div className="rounded-xl bg-slate-50 p-5 text-center text-sm text-slate-500">
                No saved chats match "{historyQuery.trim()}".
              </div>
            ) : (
              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 rounded-xl border border-slate-100">
                {filteredSessions.map((session) => {
                  const isCurrent = session.id === activeChatId;
                  const subjectName = SUBJECT_NAME_MAP[session.subject] ?? session.subject;
                  const isConfirmingDelete = confirmDeleteId === session.id;

                  return (
                    <div
                      key={session.id}
                      className={`p-3 transition-colors ${
                        isCurrent ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => handleOpenSavedChat(session)}
                          className="flex-1 text-left min-w-0 space-y-1"
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-slate-900 truncate">
                              {session.title}
                            </span>
                            {isCurrent && (
                              <span className="px-1.5 py-0.5 rounded bg-emerald-700 text-white text-[10px] font-bold shrink-0">
                                Open
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs text-slate-500">
                            <span className="font-medium text-emerald-800">
                              {session.classLevel} · {subjectName}
                            </span>
                            <span>{session.messages.length} msgs</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {formatChatDateTime(session.updatedAt)}
                            </span>
                          </div>
                        </button>

                        {!isConfirmingDelete ? (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(session.id)}
                            aria-label={`Delete chat ${session.title}`}
                            className="min-h-[36px] min-w-[36px] rounded-lg text-slate-400 hover:text-rose-700 hover:bg-rose-50 inline-flex items-center justify-center shrink-0 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        ) : (
                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDeleteSavedChat(session.id)}
                              className="min-h-[32px] px-2.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="min-h-[32px] px-2.5 rounded-lg bg-white border border-slate-200 text-slate-700 text-xs font-semibold"
                            >
                              Keep
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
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
        {messages.map((msg) => {
          const isStreamingThisMsg = msg.id === streamingMessageId;
          const timeText = formatMessageTime(msg.createdAt);

          return (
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
                  <div className="flex items-center justify-between gap-2 pb-2 mb-2.5 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                        <Bot className="w-4 h-4" />
                        WisdomLearn Teacher
                      </span>
                      {isStreamingThisMsg ? (
                        <span className="text-[11px] font-medium text-emerald-700 inline-flex items-center gap-1">
                          <Loader2 className="w-3 h-3 animate-spin" />
                          typing...
                        </span>
                      ) : (
                        timeText && (
                          <span className="text-[11px] text-slate-400">{timeText}</span>
                        )
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopy(msg.id, msg.text)}
                      className="min-h-[32px] px-2 rounded-lg text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 inline-flex items-center gap-1 transition-colors"
                    >
                      {copiedId === msg.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      {copiedId === msg.id ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}

                <TutorMessageContent text={msg.text} isUser={msg.role === 'user'} />

                {msg.role === 'user' && timeText && (
                  <div className="mt-1.5 text-right text-[11px] text-emerald-100/80">
                    {timeText}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {showTypingBubble && (
          <div className="flex justify-start">
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-700 inline-flex items-center gap-2.5 shadow-xs">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
              Teacher is typing...
            </div>
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p>{error}</p>
            {lastFailedQuestion && isOnline && (
              <button
                type="button"
                onClick={() => void askQuestion(lastFailedQuestion)}
                className="min-h-[38px] px-3.5 rounded-xl bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Try Again
              </button>
            )}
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
          disabled={isGenerating || !input.trim()}
          className="min-h-[52px] sm:min-h-0 sm:px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:bg-slate-300 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0"
        >
          <Send className="w-4 h-4" />
          {isGenerating ? 'Answering...' : 'Ask Teacher'}
        </button>
      </form>
    </div>
  );
};
