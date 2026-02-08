import { useState } from 'react';
import type { FormEvent } from 'react';

interface SignupFormProps {
  onSubmit: (username: string, password: string, confirmPassword: string) => void;
  error: string | null;
  loading: boolean;
}

export function SignupForm({ onSubmit, error, loading }: SignupFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [validationError, setValidationError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setValidationError('Passwords do not match');
      return;
    }
    if (password.length < 4) {
      setValidationError('Password must be at least 4 characters');
      return;
    }
    setValidationError('');
    onSubmit(username, password, confirmPassword);
  };

  const displayError = validationError || error;

  return (
    <form onSubmit={handleSubmit} className="auth-form" data-testid="signup-form">
      <div className="form-field">
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>
      <div className="form-field">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
      </div>
      {displayError && <p className="form-error" role="alert">{displayError}</p>}
      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Signing up...' : 'Sign Up'}
      </button>
    </form>
  );
}
