import { useEffect, useRef } from 'react';

export function useGameLoop(
  onTick: () => void,
  tickInterval: number,
  active: boolean,
) {
  const accumulatorRef = useRef(0);
  const lastTimeRef = useRef(0);
  const callbackRef = useRef(onTick);
  callbackRef.current = onTick;

  useEffect(() => {
    if (!active) return;

    accumulatorRef.current = 0;
    lastTimeRef.current = 0;

    let rafId: number;

    const loop = (timestamp: number) => {
      if (lastTimeRef.current === 0) {
        lastTimeRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;
      accumulatorRef.current += delta;

      while (accumulatorRef.current >= tickInterval) {
        callbackRef.current();
        accumulatorRef.current -= tickInterval;
      }

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(rafId);
  }, [tickInterval, active]);
}
