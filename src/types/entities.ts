export type CareTaskStatus = 'pending' | 'in_progress' | 'awaiting_review' | 'disputed' | 'archived';
export type RoomStatus = 'occupied' | 'vacant' | 'maintenance' | 'isolated';
export type CheckInRisk = 'low' | 'medium' | 'high' | 'critical';
export type HandoverStatus = 'open' | 'processing' | 'resolved' | 'closed';
export type SupplyStatus = 'allocated' | 'consumed' | 'returned' | 'expired';
export type ShiftStatus = 'scheduled' | 'active' | 'handover' | 'completed';
export type FeedbackStatus = 'submitted' | 'acknowledged' | 'in_progress' | 'closed';

export interface CareTask {
  id: string;
  code: string;
  name: string;
  assignee: string;
  status: CareTaskStatus;
  residentRoomId: string | null;
  description: string;
  priorityScore: number;
  updatedAt: string;
  createdAt: string;
  checkInIds: string[];
  handoverIds: string[];
  supplyIds: string[];
  version: number;
}

export interface ResidentRoom {
  id: string;
  code: string;
  name: string;
  floor: string;
  assignee: string;
  status: RoomStatus;
  residentName: string;
  careLevel: string;
  updatedAt: string;
  createdAt: string;
}

export interface CheckInRecord {
  id: string;
  taskId: string;
  roomId: string;
  version: number;
  source: 'manual' | 'nfc' | 'beacon' | 'app';
  deadline: string;
  confirmedBy: string;
  confirmedAt: string | null;
  riskLevel: CheckInRisk;
  note: string;
  evidenceUrls: string[];
  isMissing: boolean;
}

export interface HandoverRecord {
  id: string;
  taskId: string;
  roomId: string;
  triggerReason: string;
  handler: string;
  conclusion: string;
  evidenceSnapshot: Record<string, unknown>;
  status: HandoverStatus;
  createdAt: string;
  closedAt: string | null;
  version: number;
  previousVersionId: string | null;
}

export interface CareSupply {
  id: string;
  taskId: string;
  roomId: string;
  name: string;
  category: string;
  inputParams: Record<string, unknown>;
  outputResult: string;
  hitRules: string[];
  computedAt: string;
  abnormalTags: string[];
  status: SupplyStatus;
  quantity: number;
  unit: string;
}

export interface ShiftRecord {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  assignees: string[];
  inputParams: Record<string, unknown>;
  outputResult: string;
  hitRules: string[];
  computedAt: string;
  abnormalTags: string[];
  status: ShiftStatus;
  taskIds: string[];
}

export interface FamilyFeedback {
  id: string;
  roomId: string;
  familyName: string;
  contactPhone: string;
  content: string;
  inputParams: Record<string, unknown>;
  outputResult: string;
  hitRules: string[];
  computedAt: string;
  abnormalTags: string[];
  status: FeedbackStatus;
  closedAt: string | null;
}

export interface RuleConfig {
  id: string;
  name: string;
  description: string;
  inputParams: Record<string, unknown>;
  outputResult: string;
  hitRules: string[];
  computedAt: string;
  abnormalTags: string[];
  enabled: boolean;
  priority: number;
  category: 'checkin' | 'handover' | 'supply' | 'score' | 'archive';
}

export interface ScoreExplanation {
  score: number;
  hitRules: string[];
  deductions: { reason: string; points: number }[];
  suggestions: string[];
}

export interface DashboardFilter {
  status?: string[];
  assignee?: string[];
  roomId?: string[];
  dateRange?: [string, string];
  riskLevel?: CheckInRisk[];
  query?: string;
}
