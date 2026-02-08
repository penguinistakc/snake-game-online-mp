import type { Direction, Position, GameState } from '../types/game.ts';
import { moveHead } from './movement.ts';
import { checkWallCollision, checkSelfCollision, wrapPosition } from './collision.ts';

const ALL_DIRECTIONS: Direction[] = ['UP', 'DOWN', 'LEFT', 'RIGHT'];

function manhattan(a: Position, b: Position): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function isSafe(head: Position, body: Position[], gridSize: number, mode: string): boolean {
  if (mode === 'walls' && checkWallCollision(head, gridSize)) return false;
  const wrapped = mode === 'pass-thru' ? wrapPosition(head, gridSize) : head;
  return !checkSelfCollision(wrapped, body);
}

export function getAIDirection(state: GameState): Direction {
  const { snake, food, gridSize, mode } = state;
  const head = snake.body[0];

  // Filter to safe moves
  const safeMoves = ALL_DIRECTIONS.filter((dir) => {
    const next = moveHead(head, dir);
    return isSafe(next, snake.body.slice(0, -1), gridSize, mode);
  });

  if (safeMoves.length === 0) {
    return snake.direction; // no safe move, keep going
  }

  // Pick the direction that gets closest to food
  let bestDir = safeMoves[0];
  let bestDist = Infinity;

  for (const dir of safeMoves) {
    let next = moveHead(head, dir);
    if (mode === 'pass-thru') next = wrapPosition(next, gridSize);
    const dist = manhattan(next, food);
    if (dist < bestDist) {
      bestDist = dist;
      bestDir = dir;
    }
  }

  return bestDir;
}
