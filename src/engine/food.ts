import type { Position } from '../types/game.ts';

export function placeFood(gridSize: number, occupied: Position[]): Position {
  const available: Position[] = [];
  for (let x = 0; x < gridSize; x++) {
    for (let y = 0; y < gridSize; y++) {
      if (!occupied.some((p) => p.x === x && p.y === y)) {
        available.push({ x, y });
      }
    }
  }
  if (available.length === 0) {
    return { x: 0, y: 0 };
  }
  return available[Math.floor(Math.random() * available.length)];
}
