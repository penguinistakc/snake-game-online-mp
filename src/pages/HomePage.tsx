import { Link } from 'react-router';

export function HomePage() {
  return (
    <div className="home-page">
      <h1>Snake Game Online</h1>
      <p className="subtitle">Classic snake with a modern twist</p>
      <div className="menu-buttons">
        <Link to="/play" className="btn btn-large">Play</Link>
        <Link to="/leaderboard" className="btn btn-large">Leaderboard</Link>
        <Link to="/spectate" className="btn btn-large">Spectate</Link>
      </div>
    </div>
  );
}
