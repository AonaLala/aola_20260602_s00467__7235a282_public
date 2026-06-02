import dayjs from 'dayjs';
import type { CheckInRecord, HandoverRecord, FamilyFeedback, ScoreExplanation } from '@/types/entities';

export function calcCheckInCompleteness(checkIns: CheckInRecord[]): number {
  if (checkIns.length === 0) return 0;
  const completed = checkIns.filter(c => !!c.confirmedAt && !c.isMissing).length;
  return Math.round((completed / checkIns.length) * 100);
}

export function calcHandoverTimeliness(handovers: HandoverRecord[]): number {
  if (handovers.length === 0) return 100;
  const onTime = handovers.filter(h => {
    if (!h.closedAt) return false;
    const created = dayjs(h.createdAt);
    const closed = dayjs(h.closedAt);
    return closed.diff(created, 'hour') <= 24;
  }).length;
  return Math.round((onTime / handovers.length) * 100);
}

export function calcFeedbackCloseRate(feedbacks: FamilyFeedback[]): number {
  if (feedbacks.length === 0) return 100;
  const closed = feedbacks.filter(f => f.status === 'closed').length;
  return Math.round((closed / feedbacks.length) * 100);
}

export function computeScoreExplanation(
  checkIns: CheckInRecord[],
  handovers: HandoverRecord[],
  feedbacks: FamilyFeedback[],
  abnormalCount: number,
  dwellHours: number
): ScoreExplanation {
  const completeness = calcCheckInCompleteness(checkIns);
  const timeliness = calcHandoverTimeliness(handovers);
  const closeRate = calcFeedbackCloseRate(feedbacks);

  let score = 100;
  const deductions: { reason: string; points: number }[] = [];
  const hitRules: string[] = [];
  const suggestions: string[] = [];

  if (completeness < 100) {
    const pts = Math.min(30, 100 - completeness);
    score -= pts;
    deductions.push({ reason: `打卡完整率 ${completeness}%`, points: pts });
    hitRules.push('打卡缺失扣分规则');
    suggestions.push('补充缺失打卡记录并上传证据');
  }

  if (timeliness < 100) {
    const pts = Math.min(25, 100 - timeliness);
    score -= pts;
    deductions.push({ reason: `异常交接及时率 ${timeliness}%`, points: pts });
    hitRules.push('异常交接超时扣分规则');
    suggestions.push('在24小时内关闭异常交接');
  }

  if (closeRate < 100) {
    const pts = Math.min(20, 100 - closeRate);
    score -= pts;
    deductions.push({ reason: `家属反馈关闭率 ${closeRate}%`, points: pts });
    hitRules.push('家属反馈未闭环扣分规则');
    suggestions.push('跟进未关闭家属反馈并记录处理结论');
  }

  if (abnormalCount >= 2) {
    const pts = Math.min(15, abnormalCount * 3);
    score -= pts;
    deductions.push({ reason: `连续异常次数 ${abnormalCount}`, points: pts });
    hitRules.push('连续异常扣分规则');
    suggestions.push('分析异常根因并调整排班或任务分配');
  }

  if (dwellHours > 48) {
    const pts = Math.min(10, Math.floor((dwellHours - 48) / 12));
    score -= pts;
    deductions.push({ reason: `状态停留时长 ${dwellHours}h`, points: pts });
    hitRules.push('状态滞留扣分规则');
    suggestions.push('尽快推进任务复核与归档');
  }

  score = Math.max(0, score);

  return {
    score,
    hitRules,
    deductions,
    suggestions,
  };
}

export function computePriorityScore(
  completeness: number,
  timeliness: number,
  dwellHours: number,
  abnormalCount: number
): number {
  let priority = 50;
  priority += (100 - completeness) * 0.3;
  priority += (100 - timeliness) * 0.25;
  priority += Math.min(20, abnormalCount * 4);
  priority += Math.min(15, dwellHours / 4);
  return Math.round(Math.min(100, priority));
}
