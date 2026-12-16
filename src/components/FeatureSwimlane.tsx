'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';

type FeatureSwimlaneProps = {
  children: ReactNode;
  'aria-label'?: string;
};

export default function FeatureSwimlane({
  children,
  'aria-label': ariaLabel = 'Product capabilities',
}: FeatureSwimlaneProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startScrollLeft: number;
    moved: boolean;
  } | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 2);
    setCanScrollRight(el.scrollLeft < max - 2);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });

    const resizeObserver = new ResizeObserver(updateScrollState);
    resizeObserver.observe(el);

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (el.scrollWidth <= el.clientWidth) return;

      event.preventDefault();
      el.scrollBy({ left: event.deltaY, behavior: 'auto' });
    };

    el.addEventListener('wheel', onWheel, { passive: false });

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      el.removeEventListener('wheel', onWheel);
      resizeObserver.disconnect();
    };
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('.feature-swimlane-card');
    const amount = (card?.offsetWidth ?? 360) + 24;
    el.scrollBy({ left: direction * amount, behavior: 'smooth' });
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const el = trackRef.current;
    if (!el) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
    el.setPointerCapture(event.pointerId);
    el.classList.add('is-dragging');
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    if (!drag || !el || drag.pointerId !== event.pointerId) return;

    const deltaX = event.clientX - drag.startX;
    if (Math.abs(deltaX) > 3) drag.moved = true;
    el.scrollLeft = drag.startScrollLeft - deltaX;
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    const el = trackRef.current;
    if (!drag || !el || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    el.classList.remove('is-dragging');
    if (el.hasPointerCapture(event.pointerId)) {
      el.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div className="relative">
      <div
        ref={trackRef}
        className="feature-swimlane"
        role="list"
        aria-label={ariaLabel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        {children}
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 right-0 hidden items-center justify-between px-2 sm:flex lg:px-4">
        <button
          type="button"
          aria-label="Scroll features left"
          disabled={!canScrollLeft}
          onClick={() => scrollByCard(-1)}
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.08] bg-white/90 text-wt-ink shadow-wt-sm backdrop-blur transition enabled:hover:scale-105 enabled:hover:shadow-wt disabled:cursor-default disabled:opacity-0"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Scroll features right"
          disabled={!canScrollRight}
          onClick={() => scrollByCard(1)}
          className="pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/[0.08] bg-white/90 text-wt-ink shadow-wt-sm backdrop-blur transition enabled:hover:scale-105 enabled:hover:shadow-wt disabled:cursor-default disabled:opacity-0"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
