import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordInput from '../components/auth/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import '../components/auth/AuthLayout.css';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [needsSignup, setNeedsSignup] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const from = location.state?.from || '/';

  useEffect(() => {
    if (location.state?.message) {
      showToast(location.state.message, 'success');
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state?.message, location.pathname, navigate, showToast]);

  if (isAuthenticated) {
    return <Navigate to={from} replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setNeedsSignup(false);
    setSubmitting(true);

    try {
      await login(email, password);
      showToast('Welcome back! You have signed in successfully.', 'success');
      navigate(from, { replace: true });
    } catch (err) {
      if (err.code === 'ACCOUNT_NOT_FOUND') {
        setNeedsSignup(true);
        setError('');
        showToast("Don't have an account? Please sign up.", 'error');
      } else {
        setNeedsSignup(false);
        setError(err.message);
        showToast(err.message, 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Sign in to access your saved properties and personalized experience."
      alternateText="Don't have an account?"
      alternateLink="/signup"
      alternateLabel="Create one"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        {needsSignup && (
          <div className="auth-form__error auth-form__error--signup">
            Don&apos;t have an account?{' '}
            <Link to="/signup">Please sign up</Link>
          </div>
        )}
        {error && <div className="auth-form__error">{error}</div>}

        <div className="auth-form__group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
        </div>

        <div className="auth-form__group">
          <div className="auth-form__label-row">
            <label htmlFor="password">Password</label>
            <Link to="/forgot-password" className="auth-form__link">
              Forgot password?
            </Link>
          </div>
          <PasswordInput
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            autoComplete="current-password"
          />
        </div>

        <button className="auth-form__submit hover-glow" type="submit" disabled={submitting}>
          {submitting ? 'Signing in…' : 'Sign In'}
        </button>
      </form>
    </AuthLayout>
  );
}
