export interface ActiveGame {
  id: string;
  playerName: string;
  score: number;
  mode: 'walls' | 'pass-thru';
  snakeLength: number;
}
