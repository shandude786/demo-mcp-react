import { useReducer, useCallback } from 'react';
import Input from '../Input/Input';
import { validateLogin, validateSignup, hasErrors } from '../../utils/validation';
import './AuthForm.css';

/* ── Initial state ──────────────────────────────────────────────── */
const INITIAL_FIELDS = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const INITIAL_STATE = {
  isLogin: true,
  fields: INITIAL_FIELDS,
  errors: {},
  isLoading: false,
  successMessage: '',
};

/* ── Action types ───────────────────────────────────────────────── */
const TOGGLE_MODE = 'TOGGLE_MODE';
const SET_FIELD = 'SET_FIELD';
const SET_ERRORS = 'SET_ERRORS';
const SUBMIT_START = 'SUBMIT_START';
const SUBMIT_SUCCESS = 'SUBMIT_SUCCESS';
const SUBMIT_FINALLY = 'SUBMIT_FINALLY';

/* ── Reducer ────────────────────────────────────────────────────── */
function authReducer(state, action) {
  switch (action.type) {
    case TOGGLE_MODE:
      return {
        ...INITIAL_STATE,
        isLogin: !state.isLogin,
      };
    case SET_FIELD:
      return {
        ...state,
        fields: { ...state.fields, [action.name]: action.value },
        errors: { ...state.errors, [action.name]: undefined },
      };
    case SET_ERRORS:
      return { ...state, errors: action.errors };
    case SUBMIT_START:
      return { ...state, isLoading: true, successMessage: '' };
    case SUBMIT_SUCCESS:
      return {
        ...state,
        isLoading: false,
        successMessage: action.message,
        fields: INITIAL_FIELDS,
        errors: {},
      };
    case SUBMIT_FINALLY:
      return { ...state, isLoading: false };
    default:
      return state;
  }
}

function AuthForm() {
  const [state, dispatch] = useReducer(authReducer, INITIAL_STATE);
  const { isLogin, fields, errors, isLoading, successMessage } = state;

  /* Generic change handler — clears error for the edited field */
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    dispatch({ type: SET_FIELD, name, value });
  }, []);

  /* Toggle between Login and Signup — resets all state */
  const toggleMode = () => {
    dispatch({ type: TOGGLE_MODE });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* Run the appropriate validation */
    const validationErrors = isLogin
      ? validateLogin(fields)
      : validateSignup(fields);

    if (hasErrors(validationErrors)) {
      dispatch({ type: SET_ERRORS, errors: validationErrors });
      return;
    }

    dispatch({ type: SUBMIT_START });

    /* Simulate an async API call */
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      dispatch({
        type: SUBMIT_SUCCESS,
        message: isLogin ? 'Login successful! Redirecting...' : 'Account created! Welcome aboard.',
      });
    } finally {
      dispatch({ type: SUBMIT_FINALLY });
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
