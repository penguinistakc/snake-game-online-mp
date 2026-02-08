import type { ActiveGame } from '../types/spectate.ts';

interface GameListProps {
  games: ActiveGame[];
  loading: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export function GameList({ games, loading, selectedId, onSelect }: GameListProps) {
  if (loading) {
    return <div className="loading">Loading games...</div>;
  }

  return (
    <div className="game-list" data-testid="game-list">
      <h2>Active Games</h2>
      {games.map((game) => (
        <button
          key={game.id}
          className={`game-list-item ${selectedId === game.id ? 'active' : ''}`}
          onClick={() => onSelect(game.id)}
        >
          <span className="player-name">{game.playerName}</span>
          <span className="game-info">
            Score: {game.score} | {game.mode === 'walls' ? 'Walls' : 'Pass-thru'}
          </span>
        </button>
      ))}
    </div>
  );
}
