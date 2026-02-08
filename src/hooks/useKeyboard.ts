import { useEffect } from 'react';
import type { Direction, GameAction } from '../types/game.ts';

const KEY_MAP: Record<string, Direction> = {
  ArrowUp: 'UP',
  ArrowDown: 'DOWN',
  ArrowLeft: 'LEFT',
  ArrowRight: 'RIGHT',
  w: 'UP',
  s: 'DOWN',
  a: 'LEFT',
  d: 'RIGHT',
  W: 'UP',
  S: 'DOWN',
  A: 'LEFT',
  D: 'RIGHT',
};

export function useKeyboard(dispatch: React.Dispatch<GameAction>, status: string) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === ' ' || e.key === 'Spacebar') {
        e.preventDefault();
        if (status === 'idle') {
          dispatch({ type: 'START' });
        } else if (status === 'playing') {
          dispatch({ type: 'PAUSE' });
        } else if (status === 'paused') {
          dispatch({ type: 'RESUME' });
        }
        return;
      }

      const direction = KEY_MAP[e.key];
      if (direction) {
        e.preventDefault();
        dispatch({ type: 'CHANGE_DIRECTION', direction });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dispatch, status]);
}
