import { useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../components/auth/AuthLayout.css';

export default function ResetPasswordPage() {
  const { resetPassword, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  if (!token) {
    return <Navigate to="/forgot-password" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (password.length < 6) {
      const message = 'Password must be at least 6 characters.';
      setError(message);
      showToast(message, 'error');
      return;
    }

    if (password !== confirmPassword) {
      const message = 'Passwords do not match.';
      setError(message);
      showToast(message, 'error');
      return;
    }

    setSubmitting(true);

    try {
      await resetPassword(token, password);
      showToast('Password reset successfully. Please sign in with your new password.', 'success');
      navigate('/login', { replace: true });
    } catch (err) {
      setError(err.message);
      showToast(err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password"
      subtitle="Create a new password for your Signature Homes account."
      alternateText="Need a new reset link?"
      alternateLink="/forgot-password"
      alternateLabel="Request again"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <div className="auth-form__error">{error}</div>}

        <div className="auth-form__group">
          <label htmlFor="reset-password">New Password</label>
          <PasswordInput
            id="reset-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Minimum 6 characters"
            autoComplete="new-password"
          />
        </div>

        <div className="auth-form__group">
          <label htmlFor="reset-confirm-password">Confirm New Password</label>
          <PasswordInput
            id="reset-confirm-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            autoComplete="new-password"
          />
        </div>

        <button className="auth-form__submit hover-glow" type="submit" disabled={submitting}>
          {submitting ? 'Updating…' : 'Reset Password'}
        </button>
      </form>

      <p className="auth-form__helper">
        Back to <Link to="/login">Sign in</Link>
      </p>
    </AuthLayout>
  );
}
