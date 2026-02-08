import type { LeaderboardEntry } from '../types/leaderboard.ts';

interface LeaderboardTableProps {
  entries: LeaderboardEntry[];
  loading: boolean;
}

export function LeaderboardTable({ entries, loading }: LeaderboardTableProps) {
  if (loading) {
    return <div className="loading">Loading leaderboard...</div>;
  }

  return (
    <table className="leaderboard-table" data-testid="leaderboard-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Player</th>
          <th>Score</th>
          <th>Mode</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry, i) => (
          <tr key={entry.id}>
            <td>{i + 1}</td>
            <td>{entry.username}</td>
            <td>{entry.score}</td>
            <td>{entry.mode === 'walls' ? 'Walls' : 'Pass-thru'}</td>
            <td>{entry.date}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
