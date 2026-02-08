import type { GameState, GameAction, GameMode } from '../types/game.ts';
import { GRID_SIZE, MAX_DIRECTION_QUEUE } from '../constants/game.ts';
import { moveHead, isOppositeDirection } from './movement.ts';
import { checkWallCollision, checkSelfCollision, wrapPosition } from './collision.ts';
import { placeFood } from './food.ts';

function createInitialSnake() {
  const mid = Math.floor(GRID_SIZE / 2);
  return {
    body: [
      { x: mid, y: mid },
      { x: mid - 1, y: mid },
      { x: mid - 2, y: mid },
    ],
    direction: 'RIGHT' as const,
    directionQueue: [] as GameState['snake']['directionQueue'],
  };
}

export function createInitialState(mode: GameMode = 'walls'): GameState {
  const snake = createInitialSnake();
  return {
    snake,
    food: placeFood(GRID_SIZE, snake.body),
    score: 0,
    status: 'idle',
    mode,
    gridSize: GRID_SIZE,
  };
}

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START':
      if (state.status !== 'idle') return state;
      return { ...state, status: 'playing' };

    case 'PAUSE':
      if (state.status !== 'playing') return state;
      return { ...state, status: 'paused' };

    case 'RESUME':
      if (state.status !== 'paused') return state;
      return { ...state, status: 'playing' };

    case 'RESET':
      return createInitialState(state.mode);

    case 'SET_MODE': {
      if (state.status === 'playing') return state;
      return createInitialState(action.mode);
    }

    case 'CHANGE_DIRECTION': {
      if (state.status !== 'playing') return state;

      const queue = state.snake.directionQueue;
      if (queue.length >= MAX_DIRECTION_QUEUE) return state;

      const lastDir = queue.length > 0 ? queue[queue.length - 1] : state.snake.direction;
      if (isOppositeDirection(lastDir, action.direction)) return state;
      if (lastDir === action.direction) return state;

      return {
        ...state,
        snake: {
          ...state.snake,
          directionQueue: [...queue, action.direction],
        },
      };
    }

    case 'TICK': {
      if (state.status !== 'playing') return state;

      const { snake, food, mode, gridSize } = state;

      // Dequeue direction
      let direction = snake.direction;
      let queue = [...snake.directionQueue];
      if (queue.length > 0) {
        direction = queue.shift()!;
      }

      // Compute new head
      let newHead = moveHead(snake.body[0], direction);

      // Wall handling
      if (mode === 'walls') {
        if (checkWallCollision(newHead, gridSize)) {
          return { ...state, status: 'game-over' };
        }
      } else {
        newHead = wrapPosition(newHead, gridSize);
      }

      // Self collision (check against current body minus tail, unless eating)
      const eating = newHead.x === food.x && newHead.y === food.y;
      const bodyToCheck = eating ? snake.body : snake.body.slice(0, -1);
      if (checkSelfCollision(newHead, bodyToCheck)) {
        return { ...state, status: 'game-over' };
      }

      // Build new body
      const newBody = [newHead, ...snake.body];
      if (!eating) {
        newBody.pop();
      }

      const newScore = eating ? state.score + 1 : state.score;
      const newFood = eating ? placeFood(gridSize, newBody) : food;

      return {
        ...state,
        snake: { body: newBody, direction, directionQueue: queue },
        food: newFood,
        score: newScore,
      };
    }

    default:
      return state;
  }
}
