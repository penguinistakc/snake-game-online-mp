import { describe, it, expect } from 'vitest';
import { gameReducer, createInitialState } from './gameReducer.ts';
import type { GameState } from '../types/game.ts';

function playingState(overrides?: Partial<GameState>): GameState {
  return {
    ...createInitialState(),
    status: 'playing',
    ...overrides,
  };
}

describe('gameReducer', () => {
  describe('START', () => {
    it('transitions from idle to playing', () => {
      const state = createInitialState();
      const next = gameReducer(state, { type: 'START' });
      expect(next.status).toBe('playing');
    });

    it('does nothing if not idle', () => {
      const state = playingState();
      const next = gameReducer(state, { type: 'START' });
      expect(next).toBe(state);
    });
  });

  describe('PAUSE / RESUME', () => {
    it('pauses a playing game', () => {
      const state = playingState();
      const next = gameReducer(state, { type: 'PAUSE' });
      expect(next.status).toBe('paused');
    });

    it('resumes a paused game', () => {
      const state = { ...playingState(), status: 'paused' as const };
      const next = gameReducer(state, { type: 'RESUME' });
      expect(next.status).toBe('playing');
    });
  });

  describe('RESET', () => {
    it('resets to initial state preserving mode', () => {
      const state = playingState({ mode: 'pass-thru', score: 10 });
      const next = gameReducer(state, { type: 'RESET' });
      expect(next.status).toBe('idle');
      expect(next.score).toBe(0);
      expect(next.mode).toBe('pass-thru');
    });
  });

  describe('SET_MODE', () => {
    it('changes mode when not playing', () => {
      const state = createInitialState('walls');
      const next = gameReducer(state, { type: 'SET_MODE', mode: 'pass-thru' });
      expect(next.mode).toBe('pass-thru');
    });

    it('ignores mode change while playing', () => {
      const state = playingState({ mode: 'walls' });
      const next = gameReducer(state, { type: 'SET_MODE', mode: 'pass-thru' });
      expect(next.mode).toBe('walls');
    });
  });

  describe('CHANGE_DIRECTION', () => {
    it('queues a valid direction change', () => {
      const state = playingState();
      const next = gameReducer(state, { type: 'CHANGE_DIRECTION', direction: 'UP' });
      expect(next.snake.directionQueue).toEqual(['UP']);
    });

    it('rejects opposite direction', () => {
      // Initial direction is RIGHT, so LEFT is opposite
      const state = playingState();
      const next = gameReducer(state, { type: 'CHANGE_DIRECTION', direction: 'LEFT' });
      expect(next.snake.directionQueue).toEqual([]);
    });

    it('rejects same direction', () => {
      const state = playingState();
      const next = gameReducer(state, { type: 'CHANGE_DIRECTION', direction: 'RIGHT' });
      expect(next.snake.directionQueue).toEqual([]);
    });

    it('validates against last queued direction', () => {
      const state = playingState();
      let next = gameReducer(state, { type: 'CHANGE_DIRECTION', direction: 'UP' });
      // Now try DOWN — opposite of queued UP
      next = gameReducer(next, { type: 'CHANGE_DIRECTION', direction: 'DOWN' });
      expect(next.snake.directionQueue).toEqual(['UP']); // DOWN rejected
    });

    it('limits queue to max size', () => {
      const state = playingState();
      let next = gameReducer(state, { type: 'CHANGE_DIRECTION', direction: 'UP' });
      next = gameReducer(next, { type: 'CHANGE_DIRECTION', direction: 'LEFT' });
      next = gameReducer(next, { type: 'CHANGE_DIRECTION', direction: 'DOWN' });
      expect(next.snake.directionQueue).toHaveLength(2);
    });
  });

  describe('TICK', () => {
    it('moves snake in current direction', () => {
      const state = playingState({
        snake: {
          body: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
          direction: 'RIGHT',
          directionQueue: [],
        },
      });
      const next = gameReducer(state, { type: 'TICK' });
      expect(next.snake.body[0]).toEqual({ x: 11, y: 10 });
      expect(next.snake.body).toHaveLength(3);
    });

    it('dequeues direction on tick', () => {
      const state = playingState({
        snake: {
          body: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
          direction: 'RIGHT',
          directionQueue: ['UP'],
        },
      });
      const next = gameReducer(state, { type: 'TICK' });
      expect(next.snake.direction).toBe('UP');
      expect(next.snake.body[0]).toEqual({ x: 10, y: 9 });
      expect(next.snake.directionQueue).toEqual([]);
    });

    it('dies on wall collision in walls mode', () => {
      const state = playingState({
        mode: 'walls',
        snake: {
          body: [{ x: 19, y: 10 }, { x: 18, y: 10 }, { x: 17, y: 10 }],
          direction: 'RIGHT',
          directionQueue: [],
        },
      });
      const next = gameReducer(state, { type: 'TICK' });
      expect(next.status).toBe('game-over');
    });

    it('wraps in pass-thru mode', () => {
      const state = playingState({
        mode: 'pass-thru',
        snake: {
          body: [{ x: 19, y: 10 }, { x: 18, y: 10 }, { x: 17, y: 10 }],
          direction: 'RIGHT',
          directionQueue: [],
        },
      });
      const next = gameReducer(state, { type: 'TICK' });
      expect(next.status).toBe('playing');
      expect(next.snake.body[0]).toEqual({ x: 0, y: 10 });
    });

    it('grows snake and increments score on food', () => {
      const state = playingState({
        snake: {
          body: [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }],
          direction: 'RIGHT',
          directionQueue: [],
        },
        food: { x: 11, y: 10 },
        score: 0,
      });
      const next = gameReducer(state, { type: 'TICK' });
      expect(next.snake.body).toHaveLength(4);
      expect(next.score).toBe(1);
      // Food should be repositioned
      expect(next.food).not.toEqual({ x: 11, y: 10 });
    });

    it('dies on self collision', () => {
      // Snake about to loop into itself
      const state = playingState({
        snake: {
          body: [
            { x: 10, y: 10 },
            { x: 11, y: 10 },
            { x: 11, y: 11 },
            { x: 10, y: 11 },
            { x: 9, y: 11 },
            { x: 9, y: 10 },
          ],
          direction: 'DOWN',
          directionQueue: [],
        },
      });
      const next = gameReducer(state, { type: 'TICK' });
      expect(next.status).toBe('game-over');
    });

    it('does nothing when not playing', () => {
      const state = createInitialState();
      const next = gameReducer(state, { type: 'TICK' });
      expect(next).toBe(state);
    });
  });
});
