import { describe, it, expect } from 'vitest';
import { placeFood } from './food.ts';

describe('placeFood', () => {
  it('places food not on occupied positions', () => {
    const occupied = [{ x: 0, y: 0 }, { x: 1, y: 0 }];
    const food = placeFood(20, occupied);
    const isOnOccupied = occupied.some((p) => p.x === food.x && p.y === food.y);
    expect(isOnOccupied).toBe(false);
  });

  it('places food within grid bounds', () => {
    const food = placeFood(20, []);
    expect(food.x).toBeGreaterThanOrEqual(0);
    expect(food.x).toBeLessThan(20);
    expect(food.y).toBeGreaterThanOrEqual(0);
    expect(food.y).toBeLessThan(20);
  });

  it('works with small grid and many occupied cells', () => {
    // 2x2 grid with 3 occupied cells → only 1 possible position
    const occupied = [{ x: 0, y: 0 }, { x: 1, y: 0 }, { x: 0, y: 1 }];
    const food = placeFood(2, occupied);
    expect(food).toEqual({ x: 1, y: 1 });
  });
});
