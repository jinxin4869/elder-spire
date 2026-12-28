import { useCallback, useEffect, useState } from 'react';

function shouldRevealInstantly() {
  if (import.meta.env?.MODE === 'test') return true;
  if (typeof window === 'undefined') return true;
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  return false;
}

/**
 * Character-by-character typewriter text reveal hook for motion-comic dialogue.
 * Instantly reveals full text in test environments or when reduced motion is enabled.
 */
export function useTypewriter(fullText = '', charDelayMs = 22) {
  const instant = shouldRevealInstantly();
  const [visibleCount, setVisibleCount] = useState(() => (instant ? fullText.length : 0));

  useEffect(() => {
    if (!fullText) {
      setVisibleCount(0);
      return undefined;
    }
    if (shouldRevealInstantly()) {
      setVisibleCount(fullText.length);
      return undefined;
    }

    setVisibleCount(0);
    const timer = window.setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= fullText.length) {
          window.clearInterval(timer);
          return fullText.length;
        }
        return prev + 1;
      });
    }, charDelayMs);

    return () => window.clearInterval(timer);
  }, [fullText, charDelayMs]);

  const isTyping = visibleCount < fullText.length;

  const finishNow = useCallback(() => {
    setVisibleCount(fullText.length);
  }, [fullText.length]);

  return {
    displayedText: fullText.slice(0, visibleCount),
    isTyping,
    finishNow,
  };
}
