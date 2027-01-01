import type {ClassLevel, SubjectId} from '../types';

export interface TutorChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  createdAt: number;
}

export interface TutorChatSession {
  id: string;
  title: string;
  classLevel: ClassLevel;
  subject: SubjectId;
  draftInput: string;
  messages: TutorChatMessage[];
  createdAt: number;
  updatedAt: number;
}

export interface TutorStoreState {
  activeChatId: string | null;
  sessions: TutorChatSession[];
}

export const TUTOR_STORAGE_KEY = 'wisdomlearn_tutor_chat_v1';
export const TUTOR_HISTORY_STORAGE_KEY = 'wisdomlearn_tutor_history_v2';

const VALID_CLASS_LEVELS = new Set<ClassLevel>([
  'JSS1',
  'JSS2',
  'JSS3',
  'SS1',
  'SS2',
  'SS3',
]);

const VALID_SUBJECTS = new Set<SubjectId>([
  'mathematics',
  'english',
  'biology',
  'chemistry',
  'physics',
  'basic-science',
]);

const MAX_SAVED_SESSIONS = 50;
const MAX_SAVED_MESSAGES = 120;

export function createChatId(): string {
  return `chat-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function sanitizeClassLevel(val: unknown, fallback: ClassLevel = 'SS1'): ClassLevel {
  if (typeof val === 'string' && VALID_CLASS_LEVELS.has(val as ClassLevel)) {
    return val as ClassLevel;
  }
  return VALID_CLASS_LEVELS.has(fallback) ? fallback : 'SS1';
}

export function sanitizeSubjectId(val: unknown, fallback: SubjectId = 'mathematics'): SubjectId {
  if (typeof val === 'string' && VALID_SUBJECTS.has(val as SubjectId)) {
    return val as SubjectId;
  }
  return VALID_SUBJECTS.has(fallback) ? fallback : 'mathematics';
}

export function deriveSessionTitle(messages: TutorChatMessage[], fallbackTitle = 'Saved Chat'): string {
  const firstUser = messages.find((m) => m.role === 'user' && m.text.trim().length > 0);
  if (!firstUser) {
    return fallbackTitle;
  }
  const compact = firstUser.text.replace(/\s+/g, ' ').trim();
  if (compact.length <= 64) {
    return compact;
  }
  return `${compact.slice(0, 61).trimEnd()}...`;
}

function sanitizeMessages(rawMessages: unknown, fallbackTime: number): TutorChatMessage[] {
  if (!Array.isArray(rawMessages)) {
    return [];
  }

  const sanitized: TutorChatMessage[] = [];
  for (let i = 0; i < rawMessages.length; i++) {
    const item = rawMessages[i];
    if (!item || typeof item !== 'object' || Array.isArray(item)) {
      continue;
    }
    const record = item as Record<string, unknown>;
    const role = record.role;
    const text = record.text;
    if ((role !== 'user' && role !== 'model') || typeof text !== 'string') {
      continue;
    }
    // Preserve non-empty messages; also ignore empty placeholders on reload
    if (text.length === 0) {
      continue;
    }
    const id =
      typeof record.id === 'string' && record.id.trim().length > 0
        ? record.id
        : `${role}-restored-${i}`;
    const createdAt =
      typeof record.createdAt === 'number' && Number.isFinite(record.createdAt)
        ? record.createdAt
        : fallbackTime;

    sanitized.push({id, role, text, createdAt});
  }

  return sanitized.slice(-MAX_SAVED_MESSAGES);
}

function sanitizeSession(raw: unknown, defaultClass: ClassLevel): TutorChatSession | null {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return null;
  }
  const obj = raw as Record<string, unknown>;
  const now = Date.now();
  const createdAt =
    typeof obj.createdAt === 'number' && Number.isFinite(obj.createdAt) ? obj.createdAt : now;
  const updatedAt =
    typeof obj.updatedAt === 'number' && Number.isFinite(obj.updatedAt) ? obj.updatedAt : createdAt;

  const messages = sanitizeMessages(obj.messages, updatedAt);
  if (messages.length === 0) {
    return null;
  }

  const id =
    typeof obj.id === 'string' && obj.id.trim().length > 0 ? obj.id.trim() : createChatId();
  const classLevel = sanitizeClassLevel(obj.classLevel, defaultClass);
  const subject = sanitizeSubjectId(obj.subject, 'mathematics');
  const draftInput = typeof obj.draftInput === 'string' ? obj.draftInput : '';
  const rawTitle = typeof obj.title === 'string' ? obj.title.trim() : '';
  const title = rawTitle.length > 0 ? rawTitle : deriveSessionTitle(messages);

  return {
    id,
    title,
    classLevel,
    subject,
    draftInput,
    messages,
    createdAt,
    updatedAt,
  };
}

function migrateLegacyV1(defaultClass: ClassLevel): TutorStoreState | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    const rawV1 = window.localStorage.getItem(TUTOR_STORAGE_KEY);
    if (!rawV1) {
      return null;
    }
    const parsed = JSON.parse(rawV1) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    const obj = parsed as Record<string, unknown>;
    const now = Date.now();
    const messages = sanitizeMessages(obj.messages, now);
    if (messages.length === 0) {
      return null;
    }
    const lastTimestamp = messages[messages.length - 1]?.createdAt ?? now;
    const firstTimestamp = messages[0]?.createdAt ?? lastTimestamp;
    const session: TutorChatSession = {
      id: createChatId(),
      title: deriveSessionTitle(messages),
      classLevel: sanitizeClassLevel(obj.classLevel, defaultClass),
      subject: sanitizeSubjectId(obj.subject, 'mathematics'),
      draftInput: typeof obj.draftInput === 'string' ? obj.draftInput : '',
      messages,
      createdAt: firstTimestamp,
      updatedAt: lastTimestamp,
    };
    const migrated: TutorStoreState = {
      activeChatId: session.id,
      sessions: [session],
    };
    saveTutorStore(migrated);
    return migrated;
  } catch {
    return null;
  }
}

export function loadTutorStore(defaultClass: ClassLevel): TutorStoreState {
  const empty: TutorStoreState = {activeChatId: null, sessions: []};
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return empty;
    }
    const raw = window.localStorage.getItem(TUTOR_HISTORY_STORAGE_KEY);
    if (!raw) {
      return migrateLegacyV1(defaultClass) ?? empty;
    }

    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return migrateLegacyV1(defaultClass) ?? empty;
    }

    const obj = parsed as Record<string, unknown>;
    const rawSessions = Array.isArray(obj.sessions) ? obj.sessions : [];
    const seenIds = new Set<string>();
    const sessions: TutorChatSession[] = [];

    for (const item of rawSessions) {
      const clean = sanitizeSession(item, defaultClass);
      if (clean && !seenIds.has(clean.id)) {
        seenIds.add(clean.id);
        sessions.push(clean);
      }
    }

    sessions.sort((a, b) => b.updatedAt - a.updatedAt);
    const trimmed = sessions.slice(0, MAX_SAVED_SESSIONS);

    const activeChatId =
      typeof obj.activeChatId === 'string' && trimmed.some((s) => s.id === obj.activeChatId)
        ? obj.activeChatId
        : trimmed[0]?.id ?? null;

    return {
      activeChatId,
      sessions: trimmed,
    };
  } catch {
    return empty;
  }
}

export function saveTutorStore(state: TutorStoreState): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    const cleanSessions = [...state.sessions]
      .filter((s) => s.messages.length > 0)
      .sort((a, b) => b.updatedAt - a.updatedAt)
      .slice(0, MAX_SAVED_SESSIONS)
      .map((s) => ({
        ...s,
        messages: sanitizeMessages(s.messages, s.updatedAt),
      }));

    const payload: TutorStoreState = {
      activeChatId:
        state.activeChatId && cleanSessions.some((s) => s.id === state.activeChatId)
          ? state.activeChatId
          : null,
      sessions: cleanSessions,
    };
    window.localStorage.setItem(TUTOR_HISTORY_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const reducedSessions = [...state.sessions]
          .filter((s) => s.messages.length > 0)
          .sort((a, b) => b.updatedAt - a.updatedAt)
          .slice(0, 20)
          .map((s) => ({
            ...s,
            messages: sanitizeMessages(s.messages, s.updatedAt).slice(-30),
          }));
        const fallbackPayload: TutorStoreState = {
          activeChatId:
            state.activeChatId && reducedSessions.some((s) => s.id === state.activeChatId)
              ? state.activeChatId
              : null,
          sessions: reducedSessions,
        };
        window.localStorage.setItem(TUTOR_HISTORY_STORAGE_KEY, JSON.stringify(fallbackPayload));
      }
    } catch {
      // Ignore storage quota or private-mode errors safely
    }
  }
}

export function upsertTutorSession(
  store: TutorStoreState,
  session: TutorChatSession
): TutorStoreState {
  if (session.messages.length === 0) {
    return store;
  }
  const filtered = store.sessions.filter((s) => s.id !== session.id);
  const nextSessions = [session, ...filtered]
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, MAX_SAVED_SESSIONS);
  return {
    activeChatId: session.id,
    sessions: nextSessions,
  };
}

export function deleteTutorSession(
  store: TutorStoreState,
  sessionId: string
): TutorStoreState {
  const nextSessions = store.sessions.filter((s) => s.id !== sessionId);
  const nextActiveId = store.activeChatId === sessionId ? null : store.activeChatId;
  return {
    activeChatId: nextActiveId,
    sessions: nextSessions,
  };
}

export function searchTutorSessions(
  sessions: TutorChatSession[],
  query: string,
  subjectNames?: Record<string, string>
): TutorChatSession[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) {
    return sessions;
  }
  return sessions.filter((session) => {
    const subjectLabel = (subjectNames?.[session.subject] ?? session.subject).toLowerCase();
    if (
      session.title.toLowerCase().includes(trimmed) ||
      session.classLevel.toLowerCase().includes(trimmed) ||
      subjectLabel.includes(trimmed)
    ) {
      return true;
    }
    return session.messages.some((m) => m.text.toLowerCase().includes(trimmed));
  });
}

export function formatChatDateTime(timestamp: number): string {
  if (!Number.isFinite(timestamp)) {
    return '';
  }
  try {
    const date = new Date(timestamp);
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfYesterday = startOfToday - 86_400_000;
    const timeStr = new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);

    if (timestamp >= startOfToday) {
      return `Today, ${timeStr}`;
    }
    if (timestamp >= startOfYesterday) {
      return `Yesterday, ${timeStr}`;
    }
    const dateStr = new Intl.DateTimeFormat(undefined, {
      day: 'numeric',
      month: 'short',
      year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined,
    }).format(date);
    return `${dateStr}, ${timeStr}`;
  } catch {
    return new Date(timestamp).toLocaleString();
  }
}

export function formatMessageTime(timestamp?: number): string {
  if (!timestamp || !Number.isFinite(timestamp)) {
    return '';
  }
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(timestamp));
  } catch {
    return '';
  }
}

export function clearTutorChat(): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(TUTOR_STORAGE_KEY);
      window.localStorage.removeItem(TUTOR_HISTORY_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors safely
  }
}
