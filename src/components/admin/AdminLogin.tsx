import { useState, type FormEvent } from 'react';

interface AdminLoginProps {
  onSubmit: (email: string, password: string) => Promise<void>;
}

export function AdminLogin({ onSubmit }: AdminLoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await onSubmit(email.trim(), password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="hero-panel admin-login">
      <p className="eyebrow">Recruiter access</p>
      <h1 className="hero-title">Admin studio</h1>
      <p className="hero-lede">Sign in to create unique candidate interview links.</p>

      <form className="stack-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Email</span>
          <input
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>
        <label className="field">
          <span>Password</span>
          <input
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        {error && <p className="error-message">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'signing in…' : 'sign in'}
        </button>
      </form>
    </section>
  );
}
