export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const rawBase = import.meta.env.VITE_API_BASE_URL || 'https://wisdomlearn-1.ai.studio';
  const trimmedBase =
    typeof rawBase === 'string' ? rawBase.trim().replace(/\/+$/, '') : '';
  if (!trimmedBase) {
    return normalizedPath;
  }
  if (trimmedBase.endsWith('/api') && normalizedPath.startsWith('/api/')) {
    return `${trimmedBase.slice(0, -4)}${normalizedPath}`;
  }
  return `${trimmedBase}${normalizedPath}`;
}
