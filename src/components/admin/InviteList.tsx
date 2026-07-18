import { useState } from 'react';
import { buildInviteUrl } from '../../lib/invites';
import type { Invite } from '../../types/invite';

interface InviteListProps {
  invites: Invite[];
  loading: boolean;
}

function statusClass(status: Invite['status']): string {
  return `status-pill status-pill--${status}`;
}

export function InviteList({ invites, loading }: InviteListProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  async function copyLink(token: string) {
    const url = buildInviteUrl(token);
    await navigator.clipboard.writeText(url);
    setCopiedToken(token);
    window.setTimeout(() => setCopiedToken((t) => (t === token ? null : t)), 2000);
  }

  function mailLink(invite: Invite) {
    const url = buildInviteUrl(invite.token);
    const subject = encodeURIComponent(`Your 365 Adventures interview — ${invite.role_title}`);
    const body = encodeURIComponent(
      `Hi ${invite.candidate_name},\n\nPlease complete your interview using this unique link:\n${url}\n\nUse Chrome or Edge, allow microphone access, and find a quiet place.\n\n— 365 Adventures`,
    );
    window.open(`mailto:${invite.candidate_email}?subject=${subject}&body=${body}`, '_blank');
  }

  if (loading) {
    return (
      <section className="admin-card">
        <h2>Invites</h2>
        <p className="muted">Loading…</p>
      </section>
    );
  }

  return (
    <section className="admin-card">
      <h2>Invites</h2>
      {invites.length === 0 ? (
        <p className="muted">No invites yet. Create one above.</p>
      ) : (
        <ul className="invite-list">
          {invites.map((invite) => {
            const url = buildInviteUrl(invite.token);
            return (
              <li key={invite.id} className="invite-row">
                <div className="invite-main">
                  <div className="invite-title-row">
                    <strong>{invite.candidate_name}</strong>
                    <span className={statusClass(invite.status)}>{invite.status}</span>
                  </div>
                  <p className="invite-meta">
                    {invite.candidate_email} · {invite.role_title || 'No role'}
                  </p>
                  <code className="invite-url">{url}</code>
                </div>
                <div className="invite-actions">
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyLink(invite.token)}>
                    {copiedToken === invite.token ? 'Copied' : 'Copy link'}
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => mailLink(invite)}>
                    Email
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
