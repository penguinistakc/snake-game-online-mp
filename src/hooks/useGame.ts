import { useReducer, useCallback } from 'react';
import { gameReducer, createInitialState } from '../engine/gameReducer.ts';
import { useGameLoop } from './useGameLoop.ts';
import { useKeyboard } from './useKeyboard.ts';
import { useCanvas } from './useCanvas.ts';
import { getTickInterval } from '../constants/game.ts';

export function useGame() {
  const [state, dispatch] = useReducer(gameReducer, undefined, () =>
    createInitialState(),
  );

  const tick = useCallback(() => dispatch({ type: 'TICK' }), []);

  const tickInterval = getTickInterval(state.score);
  const active = state.status === 'playing';

  useGameLoop(tick, tickInterval, active);
  useKeyboard(dispatch, state.status);
  const canvasRef = useCanvas(state);

  return { state, dispatch, canvasRef };
}
