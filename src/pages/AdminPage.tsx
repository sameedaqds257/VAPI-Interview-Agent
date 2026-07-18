import { useCallback, useEffect, useState } from 'react';
import { AdminLogin } from '../components/admin/AdminLogin';
import { CreateInviteForm } from '../components/admin/CreateInviteForm';
import { InviteList } from '../components/admin/InviteList';
import { BrandHeader } from '../components/BrandHeader';
import { useAuth } from '../hooks/useAuth';
import { createInvite, listInvites } from '../lib/invites';
import type { CreateInviteInput, Invite } from '../types/invite';

export function AdminPage() {
  const { configured, loading, isAuthenticated, signIn, signOut, user } = useAuth();
  const [invites, setInvites] = useState<Invite[]>([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setListLoading(true);
    setListError(null);
    try {
      const rows = await listInvites();
      setInvites(rows);
    } catch (err) {
      setListError(err instanceof Error ? err.message : 'Failed to load invites.');
    } finally {
      setListLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      void refresh();
    }
  }, [isAuthenticated, refresh]);

  async function handleCreate(input: CreateInviteInput) {
    await createInvite(input);
    await refresh();
  }

  return (
    <div className="app app--admin">
      <BrandHeader
        compact
        trailing={
          isAuthenticated ? (
            <button type="button" className="nav-link nav-button" onClick={() => void signOut()}>
              sign out{user?.email ? ` (${user.email})` : ''}
            </button>
          ) : undefined
        }
      />
      <div className="yellow-strip">
        <p>Admin studio · create unique interview links for each candidate</p>
      </div>

      <main className="app-main app-main--admin">
        {!configured && (
          <section className="hero-panel error-card">
            <h1 className="hero-title">Supabase not configured</h1>
            <p className="hero-lede">
              Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to your
              env, then run <code>supabase/schema.sql</code> in the SQL Editor. Create an admin user
              under Authentication → Users.
            </p>
          </section>
        )}

        {configured && loading && (
          <section className="hero-panel">
            <p className="hero-lede">Checking session…</p>
          </section>
        )}

        {configured && !loading && !isAuthenticated && <AdminLogin onSubmit={signIn} />}

        {configured && !loading && isAuthenticated && (
          <div className="admin-layout">
            <CreateInviteForm onCreate={handleCreate} />
            {listError && <p className="error-message">{listError}</p>}
            <InviteList invites={invites} loading={listLoading} />
          </div>
        )}
      </main>
    </div>
  );
}
