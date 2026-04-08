export type LeadChannel = 'facebook_ads' | 'google_search' | 'zalo' | 'referral' | 'tiktok' | 'other';
export type LeadNeed = 'new_career' | 'upskill' | 'certification' | 'income' | 'unclear';
export type LeadStage = 'new' | 'approaching' | 'consulting' | 'follow_up' | 'closed_won' | 'closed_lost';
export type LeadBudget = 'under_3m' | '3_5m' | '5_10m' | 'over_10m' | 'unclear';
export type NoteType = 'spin_s' | 'spin_p' | 'spin_i' | 'spin_n' | 'general' | 'call_log';
export type TaskType = 'call' | 'zalo_message' | 'email' | 'meeting';
export type TaskStatus = 'pending' | 'done' | 'skipped';
export type ScoreLabel = 'hot' | 'warm' | 'cold';
export type UserRole = 'advisor' | 'senior_advisor' | 'sales_leader';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  job?: string;
  channel: LeadChannel;
  need: LeadNeed;
  budget: LeadBudget;
  stage: LeadStage;
  score: number;
  scoreLabel: ScoreLabel;
  assigned_advisor_id?: string;
  assigned_advisor?: UserProfile;
  initial_note?: string;
  source_campaign?: string;
  created_at: string;
  updated_at: string;
}

export interface LeadStageHistory {
  id: string;
  lead_id: string;
  from_stage?: LeadStage;
  to_stage: LeadStage;
  changed_by?: string;
  note?: string;
  created_at: string;
}

export interface LeadNote {
  id: string;
  lead_id: string;
  note_type: NoteType;
  content: string;
  created_by?: string;
  created_at: string;
}

export interface FollowUpTask {
  id: string;
  lead_id: string;
  lead?: Lead;
  due_date: string;
  task_type: TaskType;
  status: TaskStatus;
  skip_reason?: string;
  assigned_to?: string;
  automation_triggered: boolean;
  automation_day?: number;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string;
  role: UserRole;
  avatar_url?: string;
  active: boolean;
  created_at: string;
}

export interface ScoringRule {
  id: string;
  rule_name: string;
  dimension: 'channel' | 'info_completeness' | 'behavior';
  condition: Record<string, unknown>;
  points: number;
  active: boolean;
}

export interface KPIData {
  totalLeadsThisMonth: number;
  totalLeadsDelta: number;
  activeConsulting: number;
  activeConsultingDelta: number;
  closedWonThisMonth: number;
  closedWonRate: number;
  estimatedRevenue: number;
  estimatedRevenueDelta: number;
}

export interface PipelineStats {
  new: number;
  approaching: number;
  consulting: number;
  follow_up: number;
  closed_won: number;
}

export interface ScoreDistribution {
  hot: number;
  warm: number;
  cold: number;
  total: number;
}

export interface AddLeadForm {
  name: string;
  phone: string;
  email?: string;
  job?: string;
  channel?: LeadChannel;
  need?: LeadNeed;
  budget?: LeadBudget;
  assigned_advisor_id?: string;
  initial_note?: string;
}

export interface SPINNoteForm {
  lead_id: string;
  spin_s: string;
  spin_p: string;
  spin_i: string;
  spin_n: string;
}
