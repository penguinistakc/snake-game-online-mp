import type { User, LoginCredentials, SignupCredentials } from '../types/auth.ts';
import type { LeaderboardEntry } from '../types/leaderboard.ts';
import type { ActiveGame } from '../types/spectate.ts';
import type { GameMode } from '../types/game.ts';

const delay = (ms = 200) => new Promise((r) => setTimeout(r, ms));

// --- Mock data ---

const MOCK_USERS: { username: string; password: string; id: string }[] = [
  { id: '1', username: 'SnakeMaster', password: 'pass123' },
  { id: '2', username: 'GridRunner', password: 'pass123' },
  { id: '3', username: 'PixelViper', password: 'pass123' },
  { id: '4', username: 'CoilKing', password: 'pass123' },
  { id: '5', username: 'NeonSlither', password: 'pass123' },
];

let nextUserId = 6;

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: '1', username: 'SnakeMaster', score: 42, mode: 'walls', date: '2026-02-07' },
  { id: '2', username: 'GridRunner', score: 38, mode: 'pass-thru', date: '2026-02-07' },
  { id: '3', username: 'PixelViper', score: 35, mode: 'walls', date: '2026-02-06' },
  { id: '4', username: 'CoilKing', score: 33, mode: 'walls', date: '2026-02-06' },
  { id: '5', username: 'NeonSlither', score: 31, mode: 'pass-thru', date: '2026-02-06' },
  { id: '6', username: 'SnakeMaster', score: 29, mode: 'pass-thru', date: '2026-02-05' },
  { id: '7', username: 'GridRunner', score: 27, mode: 'walls', date: '2026-02-05' },
  { id: '8', username: 'TailChaser', score: 25, mode: 'walls', date: '2026-02-05' },
  { id: '9', username: 'ApexPython', score: 24, mode: 'pass-thru', date: '2026-02-04' },
  { id: '10', username: 'ScaleStorm', score: 22, mode: 'walls', date: '2026-02-04' },
  { id: '11', username: 'VenomDrift', score: 21, mode: 'pass-thru', date: '2026-02-04' },
  { id: '12', username: 'PixelViper', score: 19, mode: 'pass-thru', date: '2026-02-03' },
  { id: '13', username: 'SerpentX', score: 18, mode: 'walls', date: '2026-02-03' },
  { id: '14', username: 'CoilKing', score: 17, mode: 'pass-thru', date: '2026-02-02' },
  { id: '15', username: 'WrapMaster', score: 15, mode: 'pass-thru', date: '2026-02-02' },
  { id: '16', username: 'SlickFang', score: 14, mode: 'walls', date: '2026-02-01' },
  { id: '17', username: 'GridRunner', score: 12, mode: 'walls', date: '2026-02-01' },
  { id: '18', username: 'NeonSlither', score: 10, mode: 'walls', date: '2026-01-31' },
];

let nextLeaderboardId = 19;

const MOCK_ACTIVE_GAMES: ActiveGame[] = [
  { id: 'ai-1', playerName: 'Bot Alpha', score: 12, mode: 'walls', snakeLength: 15 },
  { id: 'ai-2', playerName: 'Bot Beta', score: 8, mode: 'pass-thru', snakeLength: 11 },
  { id: 'ai-3', playerName: 'Bot Gamma', score: 5, mode: 'walls', snakeLength: 8 },
];

// --- Session state ---

let currentUser: User | null = null;

// --- Auth API ---

export async function login(creds: LoginCredentials): Promise<User> {
  await delay();
  const found = MOCK_USERS.find(
    (u) => u.username === creds.username && u.password === creds.password,
  );
  if (!found) throw new Error('Invalid username or password');
  currentUser = { id: found.id, username: found.username };
  return currentUser;
}

export async function signup(creds: SignupCredentials): Promise<User> {
  await delay();
  if (creds.password !== creds.confirmPassword) {
    throw new Error('Passwords do not match');
  }
  if (MOCK_USERS.some((u) => u.username === creds.username)) {
    throw new Error('Username already taken');
  }
  const id = String(nextUserId++);
  MOCK_USERS.push({ id, username: creds.username, password: creds.password });
  currentUser = { id, username: creds.username };
  return currentUser;
}

export async function logout(): Promise<void> {
  await delay();
  currentUser = null;
}

export async function getCurrentUser(): Promise<User | null> {
  await delay(50);
  return currentUser;
}

// --- Leaderboard API ---

export async function getLeaderboard(): Promise<LeaderboardEntry[]> {
  await delay();
  return [...MOCK_LEADERBOARD].sort((a, b) => b.score - a.score);
}

export async function submitScore(score: number, mode: GameMode): Promise<void> {
  await delay();
  if (!currentUser) return;
  MOCK_LEADERBOARD.push({
    id: String(nextLeaderboardId++),
    username: currentUser.username,
    score,
    mode,
    date: new Date().toISOString().split('T')[0],
  });
}

// --- Spectate API ---

export async function getActiveGames(): Promise<ActiveGame[]> {
  await delay();
  return [...MOCK_ACTIVE_GAMES];
}
