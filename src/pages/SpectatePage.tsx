import { useState, useEffect } from 'react';
import { GameList } from '../components/GameList.tsx';
import { SpectatorView } from '../components/SpectatorView.tsx';
import { getActiveGames } from '../services/api.ts';
import type { ActiveGame } from '../types/spectate.ts';

export function SpectatePage() {
  const [games, setGames] = useState<ActiveGame[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    getActiveGames().then((data) => {
      setGames(data);
      setLoading(false);
    });
  }, []);

  const selectedGame = games.find((g) => g.id === selectedId);

  return (
    <div className="spectate-page">
      <h1>Spectate</h1>
      <div className="spectate-layout">
        <GameList
          games={games}
          loading={loading}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
        <div className="spectate-main">
          {selectedGame ? (
            <SpectatorView
              key={selectedGame.id}
              playerName={selectedGame.playerName}
              mode={selectedGame.mode}
            />
          ) : (
            <p className="spectate-hint">Select a game to watch</p>
          )}
        </div>
      </div>
    </div>
  );
}
