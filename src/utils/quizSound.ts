let audioContext: AudioContext | null = null;

export function playQuizFeedback(isCorrect: boolean): void {
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try {
      navigator.vibrate(isCorrect ? 50 : [80, 40, 80]);
    } catch {
      // Vibration may be unavailable even when the API is present.
    }
  }

  if (typeof window === 'undefined' || typeof window.AudioContext === 'undefined') {
    return;
  }

  try {
    audioContext ??= new AudioContext();
    const context = audioContext;
    const playTone = () => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const now = context.currentTime;

      oscillator.type = isCorrect ? 'sine' : 'square';
      oscillator.frequency.setValueAtTime(isCorrect ? 660 : 110, now);
      if (isCorrect) {
        oscillator.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      } else {
        oscillator.frequency.exponentialRampToValueAtTime(82, now + 0.18);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(isCorrect ? 0.16 : 0.08, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (isCorrect ? 0.35 : 0.24));

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + (isCorrect ? 0.36 : 0.25));
    };

    if (context.state === 'suspended') {
      void context.resume().then(playTone).catch(() => undefined);
    } else {
      playTone();
    }
  } catch {
    // Audio feedback is optional on browsers that cannot initialize WebAudio.
  }
}
