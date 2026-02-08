import { describe, it, expect } from 'vitest';
import { checkWallCollision, checkSelfCollision, wrapPosition } from './collision.ts';

describe('checkWallCollision', () => {
  it('detects collision at left wall', () => {
    expect(checkWallCollision({ x: -1, y: 5 }, 20)).toBe(true);
  });

  it('detects collision at top wall', () => {
    expect(checkWallCollision({ x: 5, y: -1 }, 20)).toBe(true);
  });

  it('detects collision at right wall', () => {
    expect(checkWallCollision({ x: 20, y: 5 }, 20)).toBe(true);
  });

  it('detects collision at bottom wall', () => {
    expect(checkWallCollision({ x: 5, y: 20 }, 20)).toBe(true);
  });

  it('returns false for valid position', () => {
    expect(checkWallCollision({ x: 0, y: 0 }, 20)).toBe(false);
    expect(checkWallCollision({ x: 19, y: 19 }, 20)).toBe(false);
    expect(checkWallCollision({ x: 10, y: 10 }, 20)).toBe(false);
  });
});

describe('checkSelfCollision', () => {
  it('detects collision with body', () => {
    const body = [{ x: 5, y: 5 }, { x: 4, y: 5 }, { x: 3, y: 5 }];
    expect(checkSelfCollision({ x: 4, y: 5 }, body)).toBe(true);
  });

  it('returns false when no collision', () => {
    const body = [{ x: 5, y: 5 }, { x: 4, y: 5 }];
    expect(checkSelfCollision({ x: 6, y: 5 }, body)).toBe(false);
  });
});

describe('wrapPosition', () => {
  it('wraps past right edge', () => {
    expect(wrapPosition({ x: 20, y: 5 }, 20)).toEqual({ x: 0, y: 5 });
  });

  it('wraps past left edge', () => {
    expect(wrapPosition({ x: -1, y: 5 }, 20)).toEqual({ x: 19, y: 5 });
  });

  it('wraps past bottom edge', () => {
    expect(wrapPosition({ x: 5, y: 20 }, 20)).toEqual({ x: 5, y: 0 });
  });

  it('wraps past top edge', () => {
    expect(wrapPosition({ x: 5, y: -1 }, 20)).toEqual({ x: 5, y: 19 });
  });

  it('leaves valid position unchanged', () => {
    expect(wrapPosition({ x: 10, y: 10 }, 20)).toEqual({ x: 10, y: 10 });
  });
});
