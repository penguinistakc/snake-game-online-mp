import type { Direction, Position } from '../types/game.ts';

const DIRECTION_VECTORS: Record<Direction, Position> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const OPPOSITES: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

export function moveHead(head: Position, direction: Direction): Position {
  const delta = DIRECTION_VECTORS[direction];
  return { x: head.x + delta.x, y: head.y + delta.y };
}

export function isOppositeDirection(a: Direction, b: Direction): boolean {
  return OPPOSITES[a] === b;
}
