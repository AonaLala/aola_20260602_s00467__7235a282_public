import type {
  CareTask,
  ResidentRoom,
  CheckInRecord,
  HandoverRecord,
  CareSupply,
  ShiftRecord,
  FamilyFeedback,
  RuleConfig,
} from '@/types/entities';
import { generateId } from '@/utils/id';

const now = new Date().toISOString();
const yesterday = new Date(Date.now() - 86400000).toISOString();
const twoDaysAgo = new Date(Date.now() - 172800000).toISOString();
const threeDaysAgo = new Date(Date.now() - 259200000).toISOString();

export const seedRooms: ResidentRoom[] = [
  { id: generateId('room'), code: 'R-301', name: '阳光双人房A', floor: '3F', assignee: '李秀英', status: 'occupied', residentName: '王建国', careLevel: '重度护理', updatedAt: now, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-302', name: '静养单人房', floor: '3F', assignee: '张桂芳', status: 'occupied', residentName: '刘淑琴', careLevel: '中度护理', updatedAt: now, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-303', name: '康复过渡房', floor: '3F', assignee: '陈丽华', status: 'occupied', residentName: '赵德明', careLevel: '轻度护理', updatedAt: yesterday, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-401', name: '家庭套房', floor: '4F', assignee: '王秀英', status: 'occupied', residentName: '孙玉梅', careLevel: '重度护理', updatedAt: now, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-402', name: '安宁疗护房', floor: '4F', assignee: '赵淑华', status: 'isolated', residentName: '周志远', careLevel: '特级护理', updatedAt: now, createdAt: twoDaysAgo },
  { id: generateId('room'), code: 'R-403', name: '普通双人房B', floor: '4F', assignee: '李秀英', status: 'occupied', residentName: '吴翠兰', careLevel: '中度护理', updatedAt: yesterday, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-201', name: '自理单人房', floor: '2F', assignee: '张桂芳', status: 'occupied', residentName: '郑国栋', careLevel: '轻度护理', updatedAt: now, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-202', name: '普通双人房C', floor: '2F', assignee: '陈丽华', status: 'vacant', residentName: '-', careLevel: '-', updatedAt: yesterday, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-203', name: '康复训练房', floor: '2F', assignee: '王秀英', status: 'maintenance', residentName: '-', careLevel: '-', updatedAt: twoDaysAgo, createdAt: threeDaysAgo },
  { id: generateId('room'), code: 'R-501', name: 'VIP景观房', floor: '5F', assignee: '赵淑华', status: 'occupied', residentName: '钱淑芬', careLevel: '重度护理', updatedAt: now, createdAt: threeDaysAgo },
];

export const seedTasks: CareTask[] = [
  { id: generateId('task'), code: 'CT-20240524-001', name: '晨间口腔护理', assignee: '李秀英', status: 'archived', residentRoomId: seedRooms[0].id, description: '为老人进行晨间口腔清洁与检查', priorityScore: 22, updatedAt: yesterday, createdAt: threeDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-002', name: '翻身防褥疮护理', assignee: '张桂芳', status: 'awaiting_review', residentRoomId: seedRooms[1].id, description: '每2小时翻身并检查皮肤状况', priorityScore: 78, updatedAt: now, createdAt: twoDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-003', name: '鼻饲营养灌注', assignee: '陈丽华', status: 'in_progress', residentRoomId: seedRooms[2].id, description: '按医嘱进行鼻饲营养液灌注', priorityScore: 65, updatedAt: now, createdAt: yesterday, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-004', name: '夜间巡房记录', assignee: '王秀英', status: 'pending', residentRoomId: seedRooms[3].id, description: '22:00-06:00每2小时巡房并记录', priorityScore: 45, updatedAt: now, createdAt: yesterday, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-005', name: '导尿管更换', assignee: '赵淑华', status: 'disputed', residentRoomId: seedRooms[4].id, description: '按规范更换导尿管并记录', priorityScore: 88, updatedAt: now, createdAt: twoDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 2 },
  { id: generateId('task'), code: 'CT-20240524-006', name: '康复训练辅助', assignee: '李秀英', status: 'in_progress', residentRoomId: seedRooms[5].id, description: '协助老人进行下肢康复训练', priorityScore: 52, updatedAt: yesterday, createdAt: twoDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-007', name: '压疮换药处理', assignee: '张桂芳', status: 'awaiting_review', residentRoomId: seedRooms[0].id, description: '对骶尾部压疮进行换药处理', priorityScore: 82, updatedAt: now, createdAt: twoDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-008', name: '血糖监测记录', assignee: '陈丽华', status: 'archived', residentRoomId: seedRooms[3].id, description: '餐前餐后血糖监测并记录', priorityScore: 30, updatedAt: yesterday, createdAt: threeDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-009', name: '吸痰护理操作', assignee: '王秀英', status: 'in_progress', residentRoomId: seedRooms[4].id, description: '按需进行气道吸痰护理', priorityScore: 70, updatedAt: now, createdAt: yesterday, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-010', name: '洗澡协助服务', assignee: '赵淑华', status: 'pending', residentRoomId: seedRooms[6].id, description: '协助老人进行床上擦浴', priorityScore: 40, updatedAt: now, createdAt: yesterday, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-011', name: '服药监督确认', assignee: '李秀英', status: 'archived', residentRoomId: seedRooms[1].id, description: '监督老人按时服药并确认吞咽', priorityScore: 25, updatedAt: yesterday, createdAt: threeDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
  { id: generateId('task'), code: 'CT-20240524-012', name: '临终关怀陪伴', assignee: '张桂芳', status: 'disputed', residentRoomId: seedRooms[4].id, description: '提供心理支持与疼痛管理', priorityScore: 95, updatedAt: now, createdAt: twoDaysAgo, checkInIds: [], handoverIds: [], supplyIds: [], version: 1 },
];

export const seedCheckIns: CheckInRecord[] = [
  { id: generateId('ci'), taskId: seedTasks[0].id, roomId: seedRooms[0].id, version: 1, source: 'app', deadline: yesterday, confirmedBy: '李秀英', confirmedAt: yesterday, riskLevel: 'low', note: '老人配合良好', evidenceUrls: [], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[1].id, roomId: seedRooms[1].id, version: 1, source: 'nfc', deadline: now, confirmedBy: '', confirmedAt: null, riskLevel: 'high', note: '翻身时间延迟', evidenceUrls: [], isMissing: true },
  { id: generateId('ci'), taskId: seedTasks[2].id, roomId: seedRooms[2].id, version: 1, source: 'manual', deadline: now, confirmedBy: '陈丽华', confirmedAt: now, riskLevel: 'medium', note: '灌注速度正常', evidenceUrls: ['evidence_001.jpg'], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[3].id, roomId: seedRooms[3].id, version: 1, source: 'beacon', deadline: now, confirmedBy: '', confirmedAt: null, riskLevel: 'low', note: '', evidenceUrls: [], isMissing: true },
  { id: generateId('ci'), taskId: seedTasks[4].id, roomId: seedRooms[4].id, version: 1, source: 'app', deadline: twoDaysAgo, confirmedBy: '赵淑华', confirmedAt: twoDaysAgo, riskLevel: 'critical', note: '导尿管堵塞需更换', evidenceUrls: ['evidence_002.jpg'], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[5].id, roomId: seedRooms[5].id, version: 1, source: 'nfc', deadline: yesterday, confirmedBy: '李秀英', confirmedAt: yesterday, riskLevel: 'low', note: '训练完成', evidenceUrls: [], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[6].id, roomId: seedRooms[0].id, version: 1, source: 'manual', deadline: now, confirmedBy: '', confirmedAt: null, riskLevel: 'high', note: '伤口渗液较多', evidenceUrls: [], isMissing: true },
  { id: generateId('ci'), taskId: seedTasks[7].id, roomId: seedRooms[3].id, version: 1, source: 'app', deadline: yesterday, confirmedBy: '陈丽华', confirmedAt: yesterday, riskLevel: 'low', note: '血糖值正常', evidenceUrls: [], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[8].id, roomId: seedRooms[4].id, version: 1, source: 'manual', deadline: now, confirmedBy: '王秀英', confirmedAt: now, riskLevel: 'critical', note: '痰液粘稠', evidenceUrls: ['evidence_003.jpg'], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[9].id, roomId: seedRooms[6].id, version: 1, source: 'nfc', deadline: now, confirmedBy: '', confirmedAt: null, riskLevel: 'medium', note: '', evidenceUrls: [], isMissing: true },
  { id: generateId('ci'), taskId: seedTasks[10].id, roomId: seedRooms[1].id, version: 1, source: 'app', deadline: yesterday, confirmedBy: '李秀英', confirmedAt: yesterday, riskLevel: 'low', note: '服药无异常', evidenceUrls: [], isMissing: false },
  { id: generateId('ci'), taskId: seedTasks[11].id, roomId: seedRooms[4].id, version: 1, source: 'manual', deadline: now, confirmedBy: '', confirmedAt: null, riskLevel: 'critical', note: '家属要求增加镇痛', evidenceUrls: [], isMissing: true },
];

export const seedHandovers: HandoverRecord[] = [
  { id: generateId('ho'), taskId: seedTasks[1].id, roomId: seedRooms[1].id, triggerReason: '打卡缺失：翻身护理未按时完成', handler: '值班主管-刘明', conclusion: '', evidenceSnapshot: { checkInId: seedCheckIns[1].id, missingReason: '突发急诊支援' }, status: 'open', createdAt: twoDaysAgo, closedAt: null, version: 1, previousVersionId: null },
  { id: generateId('ho'), taskId: seedTasks[4].id, roomId: seedRooms[4].id, triggerReason: '导尿管堵塞需紧急更换', handler: '护理组长-王芳', conclusion: '已完成更换，尿液通畅', evidenceSnapshot: { oldTubeBrand: '某品牌16Fr', newTubeBrand: '某品牌18Fr' }, status: 'closed', createdAt: threeDaysAgo, closedAt: yesterday, version: 1, previousVersionId: null },
  { id: generateId('ho'), taskId: seedTasks[6].id, roomId: seedRooms[0].id, triggerReason: '打卡缺失：压疮换药未执行', handler: '值班主管-刘明', conclusion: '', evidenceSnapshot: { checkInId: seedCheckIns[6].id, woundPhoto: null }, status: 'open', createdAt: yesterday, closedAt: null, version: 1, previousVersionId: null },
  { id: generateId('ho'), taskId: seedTasks[11].id, roomId: seedRooms[4].id, triggerReason: '家属投诉：镇痛效果不足', handler: '社工-孙丽', conclusion: '', evidenceSnapshot: { familyFeedbackId: '', painScore: 8 }, status: 'processing', createdAt: twoDaysAgo, closedAt: null, version: 1, previousVersionId: null },
  { id: generateId('ho'), taskId: seedTasks[3].id, roomId: seedRooms[3].id, triggerReason: '夜间巡房打卡连续缺失', handler: '夜班主管-周强', conclusion: '已核实并补录', evidenceSnapshot: { missedRounds: 2 }, status: 'resolved', createdAt: twoDaysAgo, closedAt: yesterday, version: 1, previousVersionId: null },
  { id: generateId('ho'), taskId: seedTasks[9].id, roomId: seedRooms[6].id, triggerReason: '洗澡服务未执行', handler: '护理组长-王芳', conclusion: '', evidenceSnapshot: { checkInId: seedCheckIns[9].id }, status: 'open', createdAt: yesterday, closedAt: null, version: 1, previousVersionId: null },
];

export const seedSupplies: CareSupply[] = [
  { id: generateId('sp'), taskId: seedTasks[4].id, roomId: seedRooms[4].id, name: '一次性导尿管', category: '耗材', inputParams: { size: '18Fr', material: '硅胶' }, outputResult: '已分配', hitRules: ['高风险房间优先'], computedAt: now, abnormalTags: [], status: 'consumed', quantity: 1, unit: '根' },
  { id: generateId('sp'), taskId: seedTasks[6].id, roomId: seedRooms[0].id, name: '压疮贴', category: '敷料', inputParams: { size: '10x10cm', type: '水胶体' }, outputResult: '已分配', hitRules: ['压疮护理包'], computedAt: now, abnormalTags: ['库存不足'], status: 'allocated', quantity: 3, unit: '片' },
  { id: generateId('sp'), taskId: seedTasks[8].id, roomId: seedRooms[4].id, name: '吸痰管', category: '耗材', inputParams: { size: '12Fr', type: '一次性' }, outputResult: '已分配', hitRules: ['气道护理包'], computedAt: now, abnormalTags: [], status: 'consumed', quantity: 5, unit: '根' },
  { id: generateId('sp'), taskId: seedTasks[2].id, roomId: seedRooms[2].id, name: '营养液', category: '药品', inputParams: { formula: '整蛋白型', volume: '500ml' }, outputResult: '已分配', hitRules: ['鼻饲医嘱匹配'], computedAt: now, abnormalTags: [], status: 'consumed', quantity: 2, unit: '袋' },
  { id: generateId('sp'), taskId: seedTasks[1].id, roomId: seedRooms[1].id, name: '翻身枕', category: '辅具', inputParams: { type: '楔形', size: '中号' }, outputResult: '已分配', hitRules: ['防褥疮辅具'], computedAt: now, abnormalTags: [], status: 'allocated', quantity: 1, unit: '个' },
  { id: generateId('sp'), taskId: seedTasks[0].id, roomId: seedRooms[0].id, name: '口腔护理包', category: '耗材', inputParams: { contents: '棉球、镊子、压舌板' }, outputResult: '已归档', hitRules: ['晨间护理包'], computedAt: yesterday, abnormalTags: [], status: 'returned', quantity: 1, unit: '包' },
  { id: generateId('sp'), taskId: seedTasks[5].id, roomId: seedRooms[5].id, name: '弹力绷带', category: '敷料', inputParams: { size: '10cmx4.5m' }, outputResult: '已分配', hitRules: ['康复训练辅具'], computedAt: yesterday, abnormalTags: [], status: 'allocated', quantity: 2, unit: '卷' },
  { id: generateId('sp'), taskId: seedTasks[7].id, roomId: seedRooms[3].id, name: '血糖试纸', category: '耗材', inputParams: { model: '某品牌' }, outputResult: '已归档', hitRules: ['监测耗材'], computedAt: yesterday, abnormalTags: [], status: 'consumed', quantity: 10, unit: '片' },
];

export const seedShifts: ShiftRecord[] = [
  { id: generateId('sh'), name: '早班-20240524', startTime: '2024-05-24T06:00:00Z', endTime: '2024-05-24T14:00:00Z', assignees: ['李秀英', '张桂芳', '陈丽华'], inputParams: { shiftType: 'day', expectedTasks: 12 }, outputResult: '已完成10/12', hitRules: ['白班标准'], computedAt: now, abnormalTags: ['2项任务延迟'], status: 'completed', taskIds: seedTasks.slice(0, 6).map(t => t.id) },
  { id: generateId('sh'), name: '中班-20240524', startTime: '2024-05-24T14:00:00Z', endTime: '2024-05-24T22:00:00Z', assignees: ['王秀英', '赵淑华'], inputParams: { shiftType: 'evening', expectedTasks: 8 }, outputResult: '进行中', hitRules: ['晚班标准'], computedAt: now, abnormalTags: [], status: 'active', taskIds: seedTasks.slice(6, 10).map(t => t.id) },
  { id: generateId('sh'), name: '夜班-20240524', startTime: '2024-05-24T22:00:00Z', endTime: '2024-05-25T06:00:00Z', assignees: ['刘明', '周强'], inputParams: { shiftType: 'night', expectedTasks: 6 }, outputResult: '待开始', hitRules: ['夜班标准'], computedAt: now, abnormalTags: [], status: 'scheduled', taskIds: [seedTasks[3].id] },
];

export const seedFeedbacks: FamilyFeedback[] = [
  { id: generateId('fb'), roomId: seedRooms[4].id, familyName: '周志远家属-周伟', contactPhone: '138****1234', content: '父亲疼痛控制不佳，希望增加镇痛药物', inputParams: { painScore: 8, currentMedication: '某止痛药' }, outputResult: '已转介医护团队评估', hitRules: ['疼痛评分>7'], computedAt: now, abnormalTags: ['高风险'], status: 'in_progress', closedAt: null },
  { id: generateId('fb'), roomId: seedRooms[0].id, familyName: '王建国家属-王磊', contactPhone: '139****5678', content: '父亲骶尾部压疮未见好转', inputParams: { woundPhoto: 'photo_001.jpg', daysSince: 5 }, outputResult: '已安排专科会诊', hitRules: ['压疮超3天未愈'], computedAt: yesterday, abnormalTags: ['需跟进'], status: 'acknowledged', closedAt: null },
  { id: generateId('fb'), roomId: seedRooms[1].id, familyName: '刘淑琴家属-刘芳', contactPhone: '137****9012', content: '母亲翻身护理时间不规律', inputParams: { missedTurns: 2 }, outputResult: '已优化排班', hitRules: ['翻身缺失'], computedAt: yesterday, abnormalTags: [], status: 'closed', closedAt: yesterday },
  { id: generateId('fb'), roomId: seedRooms[3].id, familyName: '孙玉梅家属-孙强', contactPhone: '136****3456', content: '希望增加探视时间', inputParams: { requestType: 'visiting' }, outputResult: '已解释防疫规定', hitRules: [], computedAt: twoDaysAgo, abnormalTags: [], status: 'closed', closedAt: twoDaysAgo },
  { id: generateId('fb'), roomId: seedRooms[5].id, familyName: '吴翠兰家属-吴刚', contactPhone: '135****7890', content: '母亲洗澡时被水温烫伤', inputParams: { injuryType: 'scald', severity: '轻度' }, outputResult: '已处理伤口并调整热水器', hitRules: ['安全事件'], computedAt: now, abnormalTags: ['安全事件'], status: 'in_progress', closedAt: null },
];

export const seedRules: RuleConfig[] = [
  { id: generateId('rule'), name: '打卡缺失强制异常', description: '当出现打卡缺失时，必须进入异常队列并要求补充证据', inputParams: { condition: 'checkIn.missing == true', action: 'createHandover' }, outputResult: '生成异常交接记录', hitRules: ['打卡缺失规则'], computedAt: now, abnormalTags: [], enabled: true, priority: 1, category: 'checkin' },
  { id: generateId('rule'), name: '优先级评分', description: '根据打卡完整率、异常交接及时率、状态停留时长和异常次数计算优先级分', inputParams: { weights: { completeness: 0.3, timeliness: 0.25, dwell: 0.25, abnormal: 0.2 } }, outputResult: '0-100优先级分', hitRules: ['优先级算法'], computedAt: now, abnormalTags: [], enabled: true, priority: 2, category: 'score' },
  { id: generateId('rule'), name: '关联校验', description: '照护任务与老人房间之间缺少关联时禁止归档', inputParams: { condition: 'task.roomId == null', action: 'blockArchive' }, outputResult: '阻止归档', hitRules: ['关联完整性规则'], computedAt: now, abnormalTags: [], enabled: true, priority: 3, category: 'archive' },
  { id: generateId('rule'), name: '异常交接快照', description: '执行生成异常交接后必须生成操作快照，后续修改只能形成新版本', inputParams: { action: 'snapshotOnCreate' }, outputResult: '版本化快照', hitRules: ['版本化规则'], computedAt: now, abnormalTags: [], enabled: true, priority: 4, category: 'handover' },
  { id: generateId('rule'), name: '连续异常升级', description: '异常交接不完整连续出现两次以上提升风险等级', inputParams: { threshold: 2 }, outputResult: '风险等级提升', hitRules: ['风险升级规则'], computedAt: now, abnormalTags: [], enabled: true, priority: 5, category: 'handover' },
  { id: generateId('rule'), name: '高风险房间优先', description: '特级护理和安宁疗护房间优先分配护理用品', inputParams: { careLevels: ['特级护理', '安宁疗护'] }, outputResult: '优先分配', hitRules: ['用品分配规则'], computedAt: now, abnormalTags: [], enabled: true, priority: 6, category: 'supply' },
];
