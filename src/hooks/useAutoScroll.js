import { useEffect, useRef } from 'react';

const START_DELAY_MS = 2500; // wait before scrolling, so people can start reading
const END_PAUSE_MS = 2500; // rest at the bottom before going back up
const RESUME_AFTER_MS = 3000; // after someone scrolls it themselves
const SPEED_PX_PER_S = 20;

// Returns a ref for a scrollable box. While `isActive`, if its content is cut off, the box
// slowly scrolls to the bottom, pauses, glides back to the top and starts again.
// It pauses while hovered or focused, or when someone scrolls it by hand, and it also adds
// `fades-top` / `fades-bottom` classes so the cut-off edges can be faded out.
export function useAutoScroll(isActive) {
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    const maxScroll = () => element.scrollHeight - element.clientHeight;

    function updateFades() {
      const max = maxScroll();
      element.classList.toggle('fades-top', max > 1 && element.scrollTop > 2);
      element.classList.toggle('fades-bottom', max > 1 && element.scrollTop < max - 2);
    }

    updateFades();
    const resizeObserver = new ResizeObserver(updateFades);
    resizeObserver.observe(element);
    element.addEventListener('scroll', updateFades, { passive: true });

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isActive || reducedMotion) {
      return () => {
        resizeObserver.disconnect();
        element.removeEventListener('scroll', updateFades);
      };
    }

    let frame = 0;
    let timer = 0;
    let position = element.scrollTop;
    let lastTime = 0;
    let isOnScreen = false;
    let isHeld = false; // hovered or focused
    let pausedUntil = performance.now() + START_DELAY_MS;
    let isAutoScrolling = false; // true while our own scrolling is happening

    function step(time) {
      const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.1) : 0;
      lastTime = time;
      frame = requestAnimationFrame(step);

      const max = maxScroll();
      if (max <= 1 || !isOnScreen || isHeld || time < pausedUntil) {
        position = element.scrollTop;
        return;
      }

      if (position >= max - 0.5) {
        // At the bottom: rest, glide back to the top, then wait again before the next pass.
        cancelAnimationFrame(frame);
        timer = setTimeout(() => {
          // Still being read (or off screen): carry on waiting at the bottom.
          if (isHeld || !isOnScreen || performance.now() < pausedUntil) {
            lastTime = 0;
            frame = requestAnimationFrame(step);
            return;
          }
          isAutoScrolling = true;
          element.scrollTo({ top: 0, behavior: 'smooth' });
          position = 0;
          pausedUntil = performance.now() + START_DELAY_MS;
          lastTime = 0;
          timer = setTimeout(() => {
            isAutoScrolling = false;
            frame = requestAnimationFrame(step);
          }, 900);
        }, END_PAUSE_MS);
        return;
      }

      position = Math.min(max, position + SPEED_PX_PER_S * dt);
      isAutoScrolling = true;
      element.scrollTop = position;
      isAutoScrolling = false;
    }

    // Someone scrolled it themselves: leave it where they put it for a while.
    function handleManualScroll() {
      if (isAutoScrolling) return;
      pausedUntil = performance.now() + RESUME_AFTER_MS;
    }
    const hold = () => (isHeld = true);
    const release = () => {
      isHeld = false;
      pausedUntil = Math.max(pausedUntil, performance.now() + 1000);
    };

    // The start delay counts from when the box comes into view, not from page load.
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !isOnScreen) {
        pausedUntil = Math.max(pausedUntil, performance.now() + START_DELAY_MS);
      }
      isOnScreen = entry.isIntersecting;
    });
    intersectionObserver.observe(element);

    const listeners = [
      ['wheel', handleManualScroll],
      ['touchmove', handleManualScroll],
      ['pointerenter', hold],
      ['pointerleave', release],
      ['focusin', hold],
      ['focusout', release],
    ];
    listeners.forEach(([type, listener]) =>
      element.addEventListener(type, listener, { passive: true }),
    );
    frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      element.removeEventListener('scroll', updateFades);
      listeners.forEach(([type, listener]) => element.removeEventListener(type, listener));
      // Start from the top next time the slide is shown.
      element.scrollTop = 0;
    };
  }, [isActive]);

  return elementRef;
}
