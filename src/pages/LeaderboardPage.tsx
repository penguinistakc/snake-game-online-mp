import { useState, useEffect } from 'react';
import { LeaderboardTable } from '../components/LeaderboardTable.tsx';
import { getLeaderboard } from '../services/api.ts';
import type { LeaderboardEntry } from '../types/leaderboard.ts';

export function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLeaderboard().then((data) => {
      setEntries(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="leaderboard-page">
      <h1>Leaderboard</h1>
      <LeaderboardTable entries={entries} loading={loading} />
    </div>
  );
}
