export interface SharePayload {
  title: string;
  text: string;
  url: string;
}

export const DEFAULT_APP_SHARE: SharePayload = {
  title: 'WisdomLearn — Nigerian Secondary Study App',
  text: 'Study smarter for WAEC, NECO & BECE with WisdomLearn! Complete JSS1–SS3 notes, worked examples, offline quizzes, and an AI tutor.',
  url: typeof window !== 'undefined' ? window.location.origin : 'https://wisdomlearn.app',
};

export async function triggerNativeShare(payload: SharePayload): Promise<'shared' | 'fallback'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({
        title: payload.title,
        text: payload.text,
        url: payload.url,
      });
      return 'shared';
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'shared';
      }
      return 'fallback';
    }
  }
  return 'fallback';
}

export function getWhatsAppShareUrl(payload: SharePayload): string {
  const full = `${payload.text}\n${payload.url}`;
  return `https://wa.me/?text=${encodeURIComponent(full)}`;
}

export function getFacebookShareUrl(payload: SharePayload): string {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(payload.url)}&quote=${encodeURIComponent(payload.text)}`;
}
