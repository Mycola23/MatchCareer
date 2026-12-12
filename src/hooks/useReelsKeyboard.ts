import { useEffect } from 'react';

interface ReelsKeyboardOptions {
  enabled: boolean;
  onLike: () => void;
  onDismiss: () => void;
}

/** Десктоп-демо: ArrowLeft — подобається, ArrowRight — пропустити */
export function useReelsKeyboard({ enabled, onLike, onDismiss }: ReelsKeyboardOptions) {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      // Alt/⌘ + стрілки — це навігація браузера
      if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      if (event.key === 'ArrowLeft') onLike();
      else onDismiss();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled, onLike, onDismiss]);
}
