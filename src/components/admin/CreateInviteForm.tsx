import { useState, type FormEvent } from 'react';
import type { CreateInviteInput } from '../../types/invite';

interface CreateInviteFormProps {
  onCreate: (input: CreateInviteInput) => Promise<void>;
}

export function CreateInviteForm({ onCreate }: CreateInviteFormProps) {
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [expiresInDays, setExpiresInDays] = useState(7);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [successUrl, setSuccessUrl] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccessUrl(null);
    setBusy(true);
    try {
      await onCreate({
        candidateName,
        candidateEmail,
        roleTitle,
        expiresInDays,
      });
      // FUTURE: after create, call sendInviteEmailViaN8n(createdInvite) so n8n emails automatically.
      // (Invite is still stored in Supabase; only the email hop is App → n8n.)
      setCandidateName('');
      setCandidateEmail('');
      setRoleTitle('');
      setExpiresInDays(7);
      setSuccessUrl('created');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create invite.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-card">
      <h2>Create interview invite</h2>
      <p className="muted">
        Generates a unique link you can email to the candidate. Results still flow to n8n via VAPI.
      </p>

      <form className="stack-form" onSubmit={handleSubmit}>
        <label className="field">
          <span>Candidate name</span>
          <input
            required
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            placeholder="Sara Al-Thani"
          />
        </label>
        <label className="field">
          <span>Candidate email</span>
          <input
            type="email"
            required
            value={candidateEmail}
            onChange={(e) => setCandidateEmail(e.target.value)}
            placeholder="sara@example.com"
          />
        </label>
        <label className="field">
          <span>Role title</span>
          <input
            required
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            placeholder="Adventure Guide"
          />
        </label>
        <label className="field">
          <span>Link expires in (days)</span>
          <input
            type="number"
            min={1}
            max={90}
            value={expiresInDays}
            onChange={(e) => setExpiresInDays(Number(e.target.value) || 7)}
          />
        </label>

        {error && <p className="error-message">{error}</p>}
        {successUrl && <p className="success-message">Invite created — copy the link from the list below.</p>}

        <button className="btn btn-primary" type="submit" disabled={busy}>
          {busy ? 'creating…' : 'create unique link'}
        </button>
      </form>
    </section>
  );
}
