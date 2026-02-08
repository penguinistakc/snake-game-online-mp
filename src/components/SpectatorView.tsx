import { useReducer, useCallback, useEffect } from 'react';
import { gameReducer, createInitialState } from '../engine/gameReducer.ts';
import { getAIDirection } from '../engine/ai.ts';
import { useGameLoop } from '../hooks/useGameLoop.ts';
import { useCanvas } from '../hooks/useCanvas.ts';
import { GameCanvas } from './GameCanvas.tsx';
import { GameHUD } from './GameHUD.tsx';
import { getTickInterval } from '../constants/game.ts';
import type { GameMode } from '../types/game.ts';

interface SpectatorViewProps {
  playerName: string;
  mode: GameMode;
}

export function SpectatorView({ playerName, mode }: SpectatorViewProps) {
  const [state, dispatch] = useReducer(gameReducer, mode, (m) =>
    createInitialState(m),
  );

  // Auto-start the game
  useEffect(() => {
    if (state.status === 'idle') {
      dispatch({ type: 'START' });
    }
  }, [state.status]);

  // Auto-restart on game over
  useEffect(() => {
    if (state.status === 'game-over') {
      const timeout = setTimeout(() => dispatch({ type: 'RESET' }), 1500);
      return () => clearTimeout(timeout);
    }
  }, [state.status]);

  // AI input on each tick
  const tick = useCallback(() => {
    // Only change direction if game is playing
    if (state.status === 'playing') {
      const dir = getAIDirection(state);
      if (dir !== state.snake.direction) {
        dispatch({ type: 'CHANGE_DIRECTION', direction: dir });
      }
    }
    dispatch({ type: 'TICK' });
  }, [state]);

  const tickInterval = getTickInterval(state.score);
  const active = state.status === 'playing';

  useGameLoop(tick, tickInterval, active);
  const canvasRef = useCanvas(state);

  return (
    <div className="spectator-view" data-testid="spectator-view">
      <h3>Watching: {playerName}</h3>
      <GameHUD score={state.score} mode={state.mode} />
      <div className="game-container">
        <GameCanvas canvasRef={canvasRef} />
        {state.status === 'game-over' && (
          <div className="overlay">
            <div className="overlay-content">
              <h2>Game Over</h2>
              <p>Restarting...</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
