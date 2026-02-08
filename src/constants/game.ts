export const GRID_SIZE = 20;
export const CELL_SIZE = 25;
export const CANVAS_SIZE = GRID_SIZE * CELL_SIZE;

export const INITIAL_SPEED_MS = 200;
export const MIN_SPEED_MS = 60;
export const SPEED_INCREMENT_MS = 5;

export const MAX_DIRECTION_QUEUE = 2;

export const COLORS = {
  background: '#1a1a2e',
  grid: '#16213e',
  snakeHead: '#00d2ff',
  snakeBody: '#0099cc',
  food: '#ff6b6b',
  text: '#e0e0e0',
  overlay: 'rgba(0, 0, 0, 0.7)',
} as const;

export function getTickInterval(score: number): number {
  return Math.max(MIN_SPEED_MS, INITIAL_SPEED_MS - score * SPEED_INCREMENT_MS);
}
