import { CANVAS_SIZE } from '../constants/game.ts';

interface GameCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export function GameCanvas({ canvasRef }: GameCanvasProps) {
  return (
    <canvas
      ref={canvasRef}
      width={CANVAS_SIZE}
      height={CANVAS_SIZE}
      className="game-canvas"
      data-testid="game-canvas"
    />
  );
}
