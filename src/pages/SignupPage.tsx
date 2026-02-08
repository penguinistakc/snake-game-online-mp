import { useNavigate, Link } from 'react-router';
import { SignupForm } from '../components/SignupForm.tsx';
import { useAuth } from '../context/AuthContext.tsx';

export function SignupPage() {
  const { signup, error, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (
    username: string,
    password: string,
    confirmPassword: string,
  ) => {
    try {
      await signup({ username, password, confirmPassword });
      navigate('/play');
    } catch {
      // error is displayed by form
    }
  };

  return (
    <div className="auth-page">
      <h1>Sign Up</h1>
      <SignupForm onSubmit={handleSignup} error={error} loading={loading} />
      <p className="auth-link">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}
