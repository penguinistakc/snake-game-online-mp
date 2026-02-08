import type { GameMode } from '../types/game.ts';

interface GameModeSelectorProps {
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  disabled: boolean;
}

export function GameModeSelector({ mode, onModeChange, disabled }: GameModeSelectorProps) {
  return (
    <div className="mode-selector" data-testid="mode-selector">
      <button
        className={`mode-btn ${mode === 'walls' ? 'active' : ''}`}
        onClick={() => onModeChange('walls')}
        disabled={disabled}
      >
        Walls
      </button>
      <button
        className={`mode-btn ${mode === 'pass-thru' ? 'active' : ''}`}
        onClick={() => onModeChange('pass-thru')}
        disabled={disabled}
      >
        Pass-thru
      </button>
    </div>
  );
}
