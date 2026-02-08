import { describe, it, expect } from 'vitest';
import { moveHead, isOppositeDirection } from './movement.ts';

describe('moveHead', () => {
  it('moves up', () => {
    expect(moveHead({ x: 5, y: 5 }, 'UP')).toEqual({ x: 5, y: 4 });
  });

  it('moves down', () => {
    expect(moveHead({ x: 5, y: 5 }, 'DOWN')).toEqual({ x: 5, y: 6 });
  });

  it('moves left', () => {
    expect(moveHead({ x: 5, y: 5 }, 'LEFT')).toEqual({ x: 4, y: 5 });
  });

  it('moves right', () => {
    expect(moveHead({ x: 5, y: 5 }, 'RIGHT')).toEqual({ x: 6, y: 5 });
  });
});

describe('isOppositeDirection', () => {
  it('UP is opposite of DOWN', () => {
    expect(isOppositeDirection('UP', 'DOWN')).toBe(true);
  });

  it('LEFT is opposite of RIGHT', () => {
    expect(isOppositeDirection('LEFT', 'RIGHT')).toBe(true);
  });

  it('UP is not opposite of LEFT', () => {
    expect(isOppositeDirection('UP', 'LEFT')).toBe(false);
  });

  it('is symmetric', () => {
    expect(isOppositeDirection('DOWN', 'UP')).toBe(true);
    expect(isOppositeDirection('RIGHT', 'LEFT')).toBe(true);
  });
});
