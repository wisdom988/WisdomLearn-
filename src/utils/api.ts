import {isNativeCapacitorApp} from './capacitor';

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const rawBase = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';
  const trimmedBase = rawBase.replace(/\/+$/, '');
  if (!trimmedBase) {
    if (isNativeCapacitorApp()) {
      throw new Error('AI Tutor is not configured for this app. Set VITE_API_BASE_URL to its HTTPS API origin.');
    }
    return normalizedPath;
  }
  if (isNativeCapacitorApp()) {
    let apiUrl: URL;
    try {
      apiUrl = new URL(trimmedBase);
    } catch {
      throw new Error('AI Tutor requires a valid HTTPS VITE_API_BASE_URL in the Android app.');
    }
    if (apiUrl.protocol !== 'https:') {
      throw new Error('AI Tutor requires an HTTPS VITE_API_BASE_URL in the Android app.');
    }
  }
  if (trimmedBase.endsWith('/api') && normalizedPath.startsWith('/api/')) {
    return `${trimmedBase.slice(0, -4)}${normalizedPath}`;
  }
  return `${trimmedBase}${normalizedPath}`;
}
