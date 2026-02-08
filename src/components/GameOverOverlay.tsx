interface GameOverOverlayProps {
  score: number;
  onRestart: () => void;
}

export function GameOverOverlay({ score, onRestart }: GameOverOverlayProps) {
  return (
    <div className="overlay" data-testid="game-over-overlay">
      <div className="overlay-content">
        <h2>Game Over</h2>
        <p>Final Score: {score}</p>
        <button onClick={onRestart} className="btn">
          Play Again
        </button>
      </div>
    </div>
  );
}
