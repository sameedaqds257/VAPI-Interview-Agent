/**
 * FUTURE: Send invite email via n8n (direct from the browser — no Supabase mail, no custom backend).
 *
 * Flow:
 *   Admin creates invite in Supabase (token + link stay in DB)
 *   → App POSTs { candidateName, candidateEmail, roleTitle, inviteUrl, token } to n8n Webhook
 *   → n8n Email node sends the message
 *
 * Env (add when enabling):
 *   VITE_N8N_INVITE_EMAIL_WEBHOOK_URL=https://your-n8n.host/webhook/interview-invite
 *   VITE_N8N_WEBHOOK_SECRET=optional-shared-secret
 *
 * --- n8n workflow setup ---
 * 1. New workflow → Webhook node
 *    - Method: POST
 *    - Path: interview-invite (or any path)
 *    - Respond: Immediately (or "When Last Node Finishes")
 * 2. (Optional) IF / Code node: check header `x-webhook-secret` matches your secret
 * 3. Email node (Gmail / Outlook / SMTP / Resend):
 *    - To:   {{ $json.candidateEmail }}
 *    - Subject: Your 365 Adventures interview — {{ $json.roleTitle }}
 *    - Body (HTML or text), include: {{ $json.inviteUrl }}
 * 4. Activate workflow → copy Production Webhook URL into .env
 *
 * Example email body:
 *   Hi {{ $json.candidateName }},
 *
 *   Please complete your interview using this unique link:
 *   {{ $json.inviteUrl }}
 *
 *   Use Chrome or Edge, allow microphone access, and find a quiet place.
 *
 *   — 365 Adventures
 *
 * Payload this app would send (JSON):
 * {
 *   "candidateName": "Sara",
 *   "candidateEmail": "sara@example.com",
 *   "roleTitle": "Adventure Guide",
 *   "inviteUrl": "https://your-app.vercel.app/i/<token>",
 *   "token": "<uuid>",
 *   "source": "interview-admin"
 * }
 */

import type { Invite } from '../types/invite';
import { buildInviteUrl } from './invites';

export interface InviteEmailPayload {
  candidateName: string;
  candidateEmail: string;
  roleTitle: string;
  inviteUrl: string;
  token: string;
  source: 'interview-admin';
}

export function buildInviteEmailPayload(invite: Invite): InviteEmailPayload {
  return {
    candidateName: invite.candidate_name,
    candidateEmail: invite.candidate_email,
    roleTitle: invite.role_title,
    inviteUrl: buildInviteUrl(invite.token),
    token: invite.token,
    source: 'interview-admin',
  };
}

/*
 * Uncomment this function (and call sites) when the n8n webhook is ready.
 *
export async function sendInviteEmailViaN8n(invite: Invite): Promise<void> {
  const webhookUrl = import.meta.env.VITE_N8N_INVITE_EMAIL_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error('VITE_N8N_INVITE_EMAIL_WEBHOOK_URL is not set.');
  }

  const secret = import.meta.env.VITE_N8N_WEBHOOK_SECRET;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (secret) {
    headers['x-webhook-secret'] = secret;
  }

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify(buildInviteEmailPayload(invite)),
  });

  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`n8n invite email failed (${response.status}): ${text || response.statusText}`);
  }
}
 */
