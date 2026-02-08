export function PauseOverlay() {
  return (
    <div className="overlay" data-testid="pause-overlay">
      <div className="overlay-content">
        <h2>Paused</h2>
        <p>Press Space to resume</p>
      </div>
    </div>
  );
}
