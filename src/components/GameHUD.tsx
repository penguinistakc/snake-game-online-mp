import type { GameMode } from '../types/game.ts';
import { getTickInterval } from '../constants/game.ts';

interface GameHUDProps {
  score: number;
  mode: GameMode;
}

export function GameHUD({ score, mode }: GameHUDProps) {
  const speed = Math.round(1000 / getTickInterval(score));

  return (
    <div className="game-hud" data-testid="game-hud">
      <span>Score: {score}</span>
      <span>Mode: {mode === 'walls' ? 'Walls' : 'Pass-thru'}</span>
      <span>Speed: {speed}/s</span>
    </div>
  );
}
