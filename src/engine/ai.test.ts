import { describe, it, expect } from 'vitest';
import { getAIDirection } from './ai.ts';
import { createInitialState } from './gameReducer.ts';
import type { GameState } from '../types/game.ts';

describe('getAIDirection', () => {
  it('moves toward food', () => {
    const state: GameState = {
      ...createInitialState(),
      status: 'playing',
      snake: {
        body: [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }],
        direction: 'RIGHT',
        directionQueue: [],
      },
      food: { x: 5, y: 3 },
    };
    expect(getAIDirection(state)).toBe('UP');
  });

  it('avoids wall collision in walls mode', () => {
    const state: GameState = {
      ...createInitialState('walls'),
      status: 'playing',
      snake: {
        body: [{ x: 19, y: 5 }, { x: 18, y: 5 }, { x: 17, y: 5 }],
        direction: 'RIGHT',
        directionQueue: [],
      },
      food: { x: 19, y: 3 },
    };
    // Can't go right (wall), should go up toward food
    const dir = getAIDirection(state);
    expect(dir).toBe('UP');
  });

  it('avoids self collision', () => {
    const state: GameState = {
      ...createInitialState(),
      status: 'playing',
      snake: {
        body: [
          { x: 10, y: 10 },
          { x: 10, y: 11 },
          { x: 11, y: 11 },
          { x: 11, y: 10 },
        ],
        direction: 'UP',
        directionQueue: [],
      },
      food: { x: 11, y: 9 },
    };
    const dir = getAIDirection(state);
    // Should not go RIGHT (body at 11,10) — should go UP or LEFT
    expect(['UP', 'LEFT']).toContain(dir);
  });
});
