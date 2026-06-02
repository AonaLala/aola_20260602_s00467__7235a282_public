import { describe, it, expect } from 'vitest'
import { calcCheckInCompleteness, calcHandoverTimeliness, calcFeedbackCloseRate, computeScoreExplanation, computePriorityScore } from '@/utils/domainCalc'
import type { CheckInRecord, HandoverRecord, FamilyFeedback } from '@/types/entities'

function makeCheckIn(overrides: Partial<CheckInRecord> = {}): CheckInRecord {
  return {
    id: 'ci_1',
    taskId: 't1',
    roomId: 'r1',
    version: 1,
    source: 'app',
    deadline: '2024-05-24T08:00:00Z',
    confirmedBy: '',
    confirmedAt: null,
    riskLevel: 'low',
    note: '',
    evidenceUrls: [],
    isMissing: false,
    ...overrides,
  }
}

function makeHandover(overrides: Partial<HandoverRecord> = {}): HandoverRecord {
  return {
    id: 'ho_1',
    taskId: 't1',
    roomId: 'r1',
    triggerReason: 'test',
    handler: 'h1',
    conclusion: '',
    evidenceSnapshot: {},
    status: 'open',
    createdAt: '2024-05-24T08:00:00Z',
    closedAt: null,
    version: 1,
    previousVersionId: null,
    ...overrides,
  }
}

function makeFeedback(overrides: Partial<FamilyFeedback> = {}): FamilyFeedback {
  return {
    id: 'fb_1',
    roomId: 'r1',
    familyName: '家属A',
    contactPhone: '138****0000',
    content: '内容',
    inputParams: {},
    outputResult: '',
    hitRules: [],
    computedAt: '2024-05-24T08:00:00Z',
    abnormalTags: [],
    status: 'submitted',
    closedAt: null,
    ...overrides,
  }
}

describe('domainCalc', () => {
  it('calcCheckInCompleteness 100%', () => {
    const list = [makeCheckIn({ confirmedAt: '2024-05-24T08:00:00Z' }), makeCheckIn({ confirmedAt: '2024-05-24T08:00:00Z' })]
    expect(calcCheckInCompleteness(list)).toBe(100)
  })

  it('calcCheckInCompleteness 50%', () => {
    const list = [makeCheckIn({ confirmedAt: '2024-05-24T08:00:00Z' }), makeCheckIn({ isMissing: true })]
    expect(calcCheckInCompleteness(list)).toBe(50)
  })

  it('calcHandoverTimeliness 100% when no handovers', () => {
    expect(calcHandoverTimeliness([])).toBe(100)
  })

  it('calcHandoverTimeliness on time', () => {
    const list = [makeHandover({ createdAt: '2024-05-24T08:00:00Z', closedAt: '2024-05-24T12:00:00Z' })]
    expect(calcHandoverTimeliness(list)).toBe(100)
  })

  it('calcHandoverTimeliness late', () => {
    const list = [makeHandover({ createdAt: '2024-05-24T08:00:00Z', closedAt: '2024-05-26T08:00:00Z' })]
    expect(calcHandoverTimeliness(list)).toBe(0)
  })

  it('calcFeedbackCloseRate 100% when no feedbacks', () => {
    expect(calcFeedbackCloseRate([])).toBe(100)
  })

  it('calcFeedbackCloseRate 50%', () => {
    const list = [makeFeedback({ status: 'closed' }), makeFeedback({ status: 'submitted' })]
    expect(calcFeedbackCloseRate(list)).toBe(50)
  })

  it('computeScoreExplanation returns deductions when incomplete', () => {
    const checkIns = [makeCheckIn({ isMissing: true })]
    const handovers: HandoverRecord[] = []
    const feedbacks: FamilyFeedback[] = []
    const result = computeScoreExplanation(checkIns, handovers, feedbacks, 0, 10)
    expect(result.score).toBeLessThan(100)
    expect(result.deductions.length).toBeGreaterThan(0)
    expect(result.suggestions.length).toBeGreaterThan(0)
  })

  it('computePriorityScore', () => {
    expect(computePriorityScore(100, 100, 0, 0)).toBe(50)
    expect(computePriorityScore(50, 50, 48, 2)).toBeGreaterThan(50)
  })
})
