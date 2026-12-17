/**
 * Tiny store for the smoothed scroll progress (0 .. sectionCount - 1).
 * ScrollPortrait writes it on every animation frame; readers subscribe without
 * putting the value in React state, so the page does not re-render per frame.
 */

type Listener = (progress: number) => void;

let value = 0;
const listeners = new Set<Listener>();

export function setProgress(progress: number) {
  value = progress;
  listeners.forEach((listener) => listener(progress));
}

export function getProgress() {
  return value;
}

export function subscribeProgress(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
