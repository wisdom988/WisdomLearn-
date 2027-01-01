import React, {useEffect, useState} from 'react';

const HONORIFICS = new Set([
  'dr',
  'prof',
  'professor',
  'chief',
  'sir',
  'king',
  'queen',
  'bishop',
  'emperor',
  'mr',
  'mrs',
  'ms',
  'alhaji',
  'sheikh',
]);

const PARTICLES = new Set(['of', 'the', 'and', 'wa', 'al', 'el', 'de', 'da', 'la']);

export function getBiographyInitials(name: string): string {
  const tokens = name
    .replace(/['’`]/g, '')
    .split(/[\s-]+/)
    .map((part) => part.replace(/^[^A-Za-zÀ-ÖØ-öø-ÿ]+|[^A-Za-zÀ-ÖØ-öø-ÿ]+$/g, ''))
    .filter(Boolean);

  const meaningful = tokens.filter((token, idx) => {
    const lower = token.toLowerCase();
    if (idx === 0 && HONORIFICS.has(lower)) return false;
    if (PARTICLES.has(lower)) return false;
    return true;
  });

  const pool = meaningful.length > 0 ? meaningful : tokens;
  if (pool.length === 0) return 'WL';
  if (pool.length === 1) return pool[0].slice(0, 2).toUpperCase();
  const first = pool[0].charAt(0);
  const last = pool[pool.length - 1].charAt(0);
  return `${first}${last}`.toUpperCase();
}

export interface BiographyAvatarProps {
  name: string;
  portraitUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'onDark';
  priority?: boolean;
  onImageStateChange?: (showingPortrait: boolean) => void;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-11 h-11 text-sm',
  md: 'w-14 h-14 text-base',
  lg: 'w-28 h-28 sm:w-32 sm:h-32 text-2xl sm:text-3xl',
};

export const BiographyAvatar: React.FC<BiographyAvatarProps> = ({
  name,
  portraitUrl,
  size = 'sm',
  variant = 'light',
  priority = false,
  onImageStateChange,
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [portraitUrl]);

  const showImage = Boolean(portraitUrl && !hasError);

  useEffect(() => {
    onImageStateChange?.(showImage);
  }, [onImageStateChange, showImage]);

  const sizeClass = SIZE_CLASSES[size];
  const frameClass =
    variant === 'onDark'
      ? 'bg-white/15 border border-white/30 text-white'
      : 'bg-teal-50 border border-teal-200/80 text-teal-900';

  if (!showImage) {
    return (
      <div
        aria-hidden="true"
        className={`${sizeClass} ${frameClass} rounded-full font-extrabold tracking-tight flex items-center justify-center shrink-0 select-none`}
      >
        {getBiographyInitials(name)}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} ${frameClass} rounded-full overflow-hidden shrink-0 shadow-xs`}
    >
      <img
        src={portraitUrl}
        alt={`Portrait of ${name}`}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
};
