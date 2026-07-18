export type InviteStatus = 'pending' | 'in_progress' | 'completed' | 'expired';

export interface Invite {
  id: string;
  token: string;
  candidate_name: string;
  candidate_email: string;
  role_title: string;
  status: InviteStatus;
  expires_at: string | null;
  created_by: string | null;
  created_at: string;
  started_at: string | null;
  completed_at: string | null;
}

export interface CreateInviteInput {
  candidateName: string;
  candidateEmail: string;
  roleTitle: string;
  expiresInDays?: number;
}
