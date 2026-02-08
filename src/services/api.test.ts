import { describe, it, expect } from 'vitest';
import { login, signup, logout, getCurrentUser, getLeaderboard, getActiveGames } from './api.ts';

describe('API service', () => {
  describe('auth', () => {
    it('logs in with valid credentials', async () => {
      const user = await login({ username: 'SnakeMaster', password: 'pass123' });
      expect(user.username).toBe('SnakeMaster');
    });

    it('rejects invalid credentials', async () => {
      await expect(login({ username: 'nobody', password: 'wrong' })).rejects.toThrow(
        'Invalid username or password',
      );
    });

    it('returns current user after login', async () => {
      await login({ username: 'GridRunner', password: 'pass123' });
      const user = await getCurrentUser();
      expect(user?.username).toBe('GridRunner');
    });

    it('clears user on logout', async () => {
      await login({ username: 'SnakeMaster', password: 'pass123' });
      await logout();
      const user = await getCurrentUser();
      expect(user).toBeNull();
    });

    it('signs up a new user', async () => {
      const user = await signup({
        username: 'NewPlayer',
        password: 'test1234',
        confirmPassword: 'test1234',
      });
      expect(user.username).toBe('NewPlayer');
    });

    it('rejects duplicate username on signup', async () => {
      await expect(
        signup({ username: 'SnakeMaster', password: 'any', confirmPassword: 'any' }),
      ).rejects.toThrow('Username already taken');
    });
  });

  describe('leaderboard', () => {
    it('returns sorted entries', async () => {
      const entries = await getLeaderboard();
      expect(entries.length).toBeGreaterThan(0);
      for (let i = 1; i < entries.length; i++) {
        expect(entries[i - 1].score).toBeGreaterThanOrEqual(entries[i].score);
      }
    });
  });

  describe('spectate', () => {
    it('returns active games', async () => {
      const games = await getActiveGames();
      expect(games.length).toBe(3);
      expect(games[0].playerName).toBe('Bot Alpha');
    });
  });
});
