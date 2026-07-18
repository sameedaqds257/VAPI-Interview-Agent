import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BrandHeader } from '../components/BrandHeader';
import { InterviewComplete } from '../components/InterviewComplete';
import { InterviewLanding } from '../components/InterviewLanding';
import { InterviewRoom } from '../components/InterviewRoom';
import { inviteToContext, useVapiInterview } from '../hooks/useVapiInterview';
import { getInviteByToken, validateInviteAccess } from '../lib/invites';
import { isSupabaseConfigured } from '../lib/supabase';
import type { Invite } from '../types/invite';

export function CandidateInterviewPage() {
  const { token } = useParams<{ token: string }>();
  const [invite, setInvite] = useState<Invite | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!token) {
        setLoadError('Missing interview link token.');
        setLoading(false);
        return;
      }

      if (!isSupabaseConfigured()) {
        setLoadError('Interview invites are not configured yet. Please contact the recruiter.');
        setLoading(false);
        return;
      }

      try {
        const row = await getInviteByToken(token);
        if (cancelled) return;

        if (!row) {
          setLoadError('This interview link is invalid or was not found.');
          setLoading(false);
          return;
        }

        const access = validateInviteAccess(row);
        if (!access.ok) {
          setLoadError(access.reason);
          setInvite(row);
          setLoading(false);
          return;
        }

        setInvite(row);
        setLoadError(null);
      } catch (err) {
        if (cancelled) return;
        setLoadError(err instanceof Error ? err.message : 'Failed to load invite.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const context = useMemo(() => (invite ? inviteToContext(invite) : {}), [invite]);
  const { status, isSpeaking, liveCaption, error, startInterview, endInterview } =
    useVapiInterview(context);

  const isActive = status === 'connecting' || status === 'in_progress';
  const blocked = Boolean(loadError) && status === 'idle';

  return (
    <div className="app app--interview">
      <BrandHeader compact />
      <div className="yellow-strip">
        <p>Live voice interview · allow microphone when prompted</p>
      </div>
      <main className="app-main">
        {loading && (
          <section className="hero-panel">
            <p className="hero-lede">Loading your interview…</p>
          </section>
        )}

        {!loading && blocked && (
          <section className="hero-panel error-card">
            <h1 className="hero-title">Unable to start</h1>
            <p className="error-message">{loadError}</p>
          </section>
        )}

        {!loading && !blocked && invite && status === 'idle' && (
          <InterviewLanding
            onStart={startInterview}
            isLoading={false}
            candidateName={invite.candidate_name}
            roleTitle={invite.role_title}
          />
        )}

        {!loading && !blocked && isActive && (
          <InterviewRoom
            isSpeaking={isSpeaking}
            isConnecting={status === 'connecting'}
            liveCaption={liveCaption}
            onEnd={endInterview}
            roleTitle={invite?.role_title}
          />
        )}

        {!loading && !blocked && status === 'complete' && (
          <InterviewComplete candidateName={invite?.candidate_name} />
        )}

        {!loading && !blocked && status === 'error' && (
          <section className="hero-panel error-card">
            <h1 className="hero-title">Something went wrong</h1>
            <p className="error-message">{error}</p>
            <button className="btn btn-primary" onClick={startInterview}>
              try again
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
