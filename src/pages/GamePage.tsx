import { useGame } from '../hooks/useGame.ts';
import { GameCanvas } from '../components/GameCanvas.tsx';
import { GameHUD } from '../components/GameHUD.tsx';
import { GameOverOverlay } from '../components/GameOverOverlay.tsx';
import { PauseOverlay } from '../components/PauseOverlay.tsx';
import { GameModeSelector } from '../components/GameModeSelector.tsx';
import { useAuth } from '../context/AuthContext.tsx';
import { submitScore } from '../services/api.ts';

export function GamePage() {
  const { state, dispatch, canvasRef } = useGame();
  const { user } = useAuth();

  const handleRestart = () => {
    if (state.status === 'game-over' && user && state.score > 0) {
      submitScore(state.score, state.mode);
    }
    dispatch({ type: 'RESET' });
  };

  return (
    <div className="game-page">
      <GameModeSelector
        mode={state.mode}
        onModeChange={(mode) => dispatch({ type: 'SET_MODE', mode })}
        disabled={state.status === 'playing'}
      />
      <GameHUD score={state.score} mode={state.mode} />
      <div className="game-container">
        <GameCanvas canvasRef={canvasRef} />
        {state.status === 'idle' && (
          <div className="overlay" data-testid="start-overlay">
            <div className="overlay-content">
              <h2>Snake Game</h2>
              <p>Press Space to start</p>
              <p className="hint">WASD or Arrow Keys to move</p>
            </div>
          </div>
        )}
        {state.status === 'paused' && <PauseOverlay />}
        {state.status === 'game-over' && (
          <GameOverOverlay score={state.score} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}
