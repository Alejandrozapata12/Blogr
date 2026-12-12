import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Login() {
  const { pathname } = useLocation();
  const isSignUp = pathname === '/signup';
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(
      'Demo mode: authentication is not connected. Your details were not sent or stored.',
    );
  };

  const handlePasswordReset = () => {
    setMessage('Password recovery is not available in this demo.');
  };

  return (
    <main className="content-page auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <p className="page-eyebrow">Welcome to Blogr</p>
        <h1 id="auth-title">{isSignUp ? 'Create your account' : 'Welcome back'}</h1>
        <p className="page-lead">
          {isSignUp
            ? 'Start building your publishing space today.'
            : 'Sign in to continue to your publishing space.'}
        </p>

        <form className="form-stack" onSubmit={handleSubmit}>
          {isSignUp && (
            <label>
              Name
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
              />
            </label>
          )}
          <label>
            Email address
            <input
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            Password
            <span className="password-field">
              <input
                type={passwordVisible ? 'text' : 'password'}
                name="password"
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                placeholder="Enter your password"
                minLength={isSignUp ? 8 : undefined}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setPasswordVisible((visible) => !visible)}
                aria-label={passwordVisible ? 'Hide password' : 'Show password'}
              >
                {passwordVisible ? 'Hide' : 'Show'}
              </button>
            </span>
          </label>

          {!isSignUp && (
            <div className="auth-options">
              <label className="checkbox-label">
                <input type="checkbox" name="remember" />
                Remember me
              </label>
              <button className="text-button" type="button" onClick={handlePasswordReset}>
                Forgot password?
              </button>
            </div>
          )}

          <button className="primary-button" type="submit">
            {isSignUp ? 'Create account' : 'Sign in'}
          </button>
        </form>

        <p className="form-status" role="status" aria-live="polite">{message}</p>
        <p className="auth-switch">
          {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
          <Link to={isSignUp ? '/login' : '/signup'}>
            {isSignUp ? 'Sign in' : 'Create one'}
          </Link>
        </p>
        <p className="demo-notice">
          This is a front-end demo. No account is created and no credentials are saved.
        </p>
      </section>
    </main>
  );
}

export default Login;