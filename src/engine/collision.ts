import type { Position } from '../types/game.ts';

export function checkWallCollision(pos: Position, gridSize: number): boolean {
  return pos.x < 0 || pos.x >= gridSize || pos.y < 0 || pos.y >= gridSize;
}

export function checkSelfCollision(head: Position, body: Position[]): boolean {
  return body.some((seg) => seg.x === head.x && seg.y === head.y);
}

export function wrapPosition(pos: Position, gridSize: number): Position {
  return {
    x: ((pos.x % gridSize) + gridSize) % gridSize,
    y: ((pos.y % gridSize) + gridSize) % gridSize,
  };
}
