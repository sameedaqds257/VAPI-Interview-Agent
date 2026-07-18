import type { CreateInviteInput, Invite } from '../types/invite';
import { getSupabase } from './supabase';

function inviteLink(token: string): string {
  return `${window.location.origin}/i/${token}`;
}

export function buildInviteUrl(token: string): string {
  return inviteLink(token);
}

export async function listInvites(): Promise<Invite[]> {
  const { data, error } = await getSupabase()
    .from('invites')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as Invite[];
}

export async function createInvite(input: CreateInviteInput): Promise<Invite> {
  const {
    data: { user },
  } = await getSupabase().auth.getUser();

  const expiresAt =
    input.expiresInDays && input.expiresInDays > 0
      ? new Date(Date.now() + input.expiresInDays * 24 * 60 * 60 * 1000).toISOString()
      : null;

  const { data, error } = await getSupabase()
    .from('invites')
    .insert({
      candidate_name: input.candidateName.trim(),
      candidate_email: input.candidateEmail.trim().toLowerCase(),
      role_title: input.roleTitle.trim(),
      expires_at: expiresAt,
      created_by: user?.id ?? null,
      status: 'pending',
    })
    .select('*')
    .single();

  if (error) throw error;
  return data as Invite;
}

export async function getInviteByToken(token: string): Promise<Invite | null> {
  const { data, error } = await getSupabase().rpc('get_invite_by_token', {
    p_token: token,
  });

  if (error) throw error;
  const rows = data as Invite[] | null;
  return rows?.[0] ?? null;
}

export async function markInviteStarted(token: string): Promise<Invite | null> {
  const { data, error } = await getSupabase().rpc('mark_invite_started', {
    p_token: token,
  });

  if (error) throw error;
  return (data as Invite) ?? null;
}

export async function markInviteCompleted(token: string): Promise<Invite | null> {
  const { data, error } = await getSupabase().rpc('mark_invite_completed', {
    p_token: token,
  });

  if (error) throw error;
  return (data as Invite) ?? null;
}

export function validateInviteAccess(invite: Invite): { ok: true } | { ok: false; reason: string } {
  if (invite.status === 'completed') {
    return { ok: false, reason: 'This interview link has already been used.' };
  }
  if (invite.status === 'expired') {
    return { ok: false, reason: 'This interview link has expired.' };
  }
  if (invite.expires_at && new Date(invite.expires_at).getTime() < Date.now()) {
    return { ok: false, reason: 'This interview link has expired.' };
  }
  if (invite.status !== 'pending' && invite.status !== 'in_progress') {
    return { ok: false, reason: 'This interview link is no longer valid.' };
  }
  return { ok: true };
}
