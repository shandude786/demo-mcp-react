import { useState, useCallback } from 'react';
import Input from '../Input/Input';
import { validateLogin, validateSignup, hasErrors } from '../../utils/validation';
import './AuthForm.css';

/* Initial empty state for all form fields */
const INITIAL_FIELDS = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  /* Generic change handler — clears error for the edited field */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }, []);

  /* Toggle between Login and Signup — resets all state */
  const toggleMode = () => {
    setIsLogin((prev) => !prev);
    setFields(INITIAL_FIELDS);
    setErrors({});
    setSuccessMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* Run the appropriate validation */
    const validationErrors = isLogin
      ? validateLogin(fields)
      : validateSignup(fields);

    if (hasErrors(validationErrors)) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);
    setSuccessMessage('');

    /* Simulate an async API call */
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccessMessage(
        isLogin ? 'Login successful! Redirecting...' : 'Account created! Welcome aboard.'
      );
      setFields(INITIAL_FIELDS);
      setErrors({});
    } finally {
      setIsLoading(false);
    }
  };

  /* Disable submit when required fields are empty */
  const isFormValid = isLogin
    ? fields.email && fields.password
    : fields.name && fields.email && fields.password && fields.confirmPassword;

  return (
    <div className="auth-wrapper">
      <div className="auth-card" role="main">

        {/* ── Header ── */}
        <div className="auth-header">
          <h1 className="auth-title">
            {isLogin ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="auth-subtitle">
            {isLogin ? 'Sign in to your account' : 'Fill in the details to get started'}
          </p>
        </div>

        {/* ── Success banner ── */}
        {successMessage && (
          <div className="auth-success" role="status" aria-live="polite">
            {successMessage}
          </div>
        )}

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="auth-form" noValidate>

          {/* Full Name — signup only */}
          {!isLogin && (
            <Input
              label="Full Name"
              id="name"
              type="text"
              value={fields.name}
              onChange={handleChange}
              error={errors.name}
              placeholder="John Doe"
              autoComplete="name"
            />
          )}

          <Input
            label="Email Address"
            id="email"
            type="email"
            value={fields.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@example.com"
            autoComplete="email"
          />

          <Input
            label="Password"
            id="password"
            type="password"
            value={fields.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="••••••••"
            autoComplete={isLogin ? 'current-password' : 'new-password'}
          />

          {/* Confirm Password — signup only */}
          {!isLogin && (
            <Input
              label="Confirm Password"
              id="confirmPassword"
              type="password"
              value={fields.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
              placeholder="••••••••"
              autoComplete="new-password"
            />
          )}

          {/* Forgot Password — login only */}
          {isLogin && (
            <div className="auth-forgot">
              <a
                href="#forgot"
                className="auth-link"
                onClick={(e) => e.preventDefault()}
              >
                Forgot password?
              </a>
            </div>
          )}

          {/* Submit button — disabled while invalid or loading */}
          <button
            type="submit"
            className="auth-button"
            disabled={!isFormValid || isLoading}
            aria-busy={isLoading}
          >
            {isLoading
              ? <span className="auth-spinner" aria-label="Loading" />
              : isLogin ? 'Sign In' : 'Create Account'
            }
          </button>
        </form>

        {/* ── Toggle mode ── */}
        <p className="auth-toggle">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            className="auth-link auth-link--button"
            onClick={toggleMode}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>

      </div>
    </div>
  );
}

export default AuthForm;
