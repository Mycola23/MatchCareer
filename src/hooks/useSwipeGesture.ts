import { useRef, useState, type PointerEvent } from 'react';
import { SWIPE } from '@/constants/reels';
import type { SwipeDirection } from '@/types/reels';

interface SwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  disabled?: boolean;
}

interface Gesture {
  pointerId: number;
  startX: number;
  startY: number;
  dragging: boolean;
}

/** Натискання на ці елементи не починає свайп, тому їхні кліки працюють як звичайно */
const INTERACTIVE_SELECTOR = 'button, a, input, select, textarea, label';

/**
 * Горизонтальний свайп на Pointer Events (палець і миша).
 * Вертикальний рух ігнорується й лишається браузеру (touch-action: pan-y).
 */
export function useSwipeGesture({ onSwipeLeft, onSwipeRight, disabled = false }: SwipeOptions) {
  const gesture = useRef<Gesture | null>(null);
  const [offsetX, setOffsetX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const reset = () => {
    gesture.current = null;
    setOffsetX(0);
    setIsDragging(false);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (disabled || !event.isPrimary || event.button !== 0) return;
    if ((event.target as Element).closest(INTERACTIVE_SELECTOR)) return;
    gesture.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, dragging: false };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    // Кнопку миші відпустили поза карткою ще до захоплення вказівника
    if (event.buttons === 0) {
      reset();
      return;
    }

    const dx = event.clientX - current.startX;
    if (!current.dragging) {
      const dy = event.clientY - current.startY;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE.DRAG_SLOP) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        gesture.current = null;
        return;
      }
      current.dragging = true;
      // Захоплюємо лише після початку руху, щоб не перехоплювати звичайні кліки
      event.currentTarget.setPointerCapture(event.pointerId);
      setIsDragging(true);
    }
    setOffsetX(dx);
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const current = gesture.current;
    if (!current || current.pointerId !== event.pointerId) return;
    const dx = event.clientX - current.startX;
    const wasDragging = current.dragging;
    reset();

    if (!wasDragging || disabled) return;
    if (dx < -SWIPE.COMMIT_THRESHOLD) onSwipeLeft();
    else if (dx > SWIPE.COMMIT_THRESHOLD) onSwipeRight();
  };

  const onPointerCancel = () => reset();

  let direction: SwipeDirection | null = null;
  if (offsetX < -SWIPE.INDICATOR_THRESHOLD) direction = 'left';
  else if (offsetX > SWIPE.INDICATOR_THRESHOLD) direction = 'right';

  const rotation = Math.max(
    -SWIPE.MAX_ROTATION_DEG,
    Math.min(SWIPE.MAX_ROTATION_DEG, offsetX / SWIPE.PX_PER_DEGREE),
  );

  return {
    offsetX,
    rotation,
    isDragging,
    direction,
    handlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel },
  };
}
