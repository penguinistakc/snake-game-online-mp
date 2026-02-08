import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext.tsx';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="header">
      <Link to="/" className="logo">Snake Game</Link>
      <nav className="nav">
        <Link to="/play">Play</Link>
        <Link to="/leaderboard">Leaderboard</Link>
        <Link to="/spectate">Spectate</Link>
      </nav>
      <div className="auth-nav">
        {user ? (
          <>
            <span className="username">{user.username}</span>
            <button onClick={logout} className="btn btn-small">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-small">Log In</Link>
            <Link to="/signup" className="btn btn-small">Sign Up</Link>
          </>
        )}
      </div>
    </header>
  );
}
