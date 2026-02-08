import { useNavigate, Link } from 'react-router';
import { LoginForm } from '../components/LoginForm.tsx';
import { useAuth } from '../context/AuthContext.tsx';

export function LoginPage() {
  const { login, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (username: string, password: string) => {
    try {
      await login({ username, password });
      navigate('/play');
    } catch {
      // error is displayed by form
    }
  };

  return (
    <div className="auth-page">
      <h1>Log In</h1>
      <LoginForm onSubmit={handleLogin} error={error} loading={loading} />
      <p className="auth-link">
        Don't have an account? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
}
