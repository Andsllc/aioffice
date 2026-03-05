import type { Department, Project, AgentStatus, ActivityLog, KPIValue, AuditReport } from '../types';

export const MOCK_DEPARTMENTS: Department[] = [
  { id: 'president', name: '社長室', label: '意思決定・承認', color: '#ffd700', emoji: '👑', floorType: 'gold' },
  { id: 'general', name: '総務部', label: '売上管理', color: '#00ff88', emoji: '📊', floorType: 'wood' },
  { id: 'planning', name: '企画部', label: '企画立案', color: '#00d4ff', emoji: '💡', floorType: 'stone' },
  { id: 'audit', name: '監査部', label: '品質チェック', color: '#ef4444', emoji: '🛡️', floorType: 'brick' },
];

export const MOCK_PROJECTS: Project[] = [
  { id: 'apo-command', name: 'APO-COMMAND', label: 'アポどり自動化', status: 'active', color: '#00d4ff', emoji: '📞', description: 'AIによる完全自動アポどりシステム' },
  { id: 'tiktok', name: 'TikTok企画', label: 'TikTok動画量産', status: 'active', color: '#ff6b6b', emoji: '🎵', description: 'AI動画の自動生成・投稿' },
  { id: 'note', name: 'Note企画', label: '記事自動量産', status: 'planning', color: '#00ff88', emoji: '📝', description: 'AI記事の自動執筆・投稿' },
];

export const MOCK_AGENTS: AgentStatus[] = [
  { agent_id: 'president-agent', agent_name: '社長', department_id: 'president', project_id: null, status: 'idle', current_task: '報告を確認中...', tasks_today: 0, character_type: 'president' },
  { agent_id: 'general-agent', agent_name: '総務エージェント', department_id: 'general', project_id: null, status: 'working', current_task: '売上データを集計中...', tasks_today: 12, character_type: 'general' },
  { agent_id: 'planning-1', agent_name: '企画エージェントA', department_id: 'planning', project_id: null, status: 'working', current_task: 'TikTokトレンドを分析中...', tasks_today: 8, character_type: 'planning' },
  { agent_id: 'planning-2', agent_name: '企画エージェントB', department_id: 'planning', project_id: null, status: 'working', current_task: '新規企画案を立案中...', tasks_today: 5, character_type: 'planning' },
  { agent_id: 'planning-3', agent_name: '企画エージェントC', department_id: 'planning', project_id: null, status: 'idle', current_task: '議論中...', tasks_today: 3, character_type: 'planning' },
  { agent_id: 'audit-agent', agent_name: '監査エージェント', department_id: 'audit', project_id: null, status: 'working', current_task: '全プロジェクトをチェック中...', tasks_today: 15, character_type: 'audit' },

  { agent_id: 'apo-orchestrator', agent_name: 'Orchestrator', department_id: null, project_id: 'apo-command', status: 'working', current_task: '週次計画を生成中...', tasks_today: 1, character_type: 'president' },
  { agent_id: 'apo-research', agent_name: 'Research Agent', department_id: null, project_id: 'apo-command', status: 'working', current_task: 'リード247件を分析中...', tasks_today: 247, character_type: 'planning' },
  { agent_id: 'apo-outreach', agent_name: 'Outreach Agent', department_id: null, project_id: 'apo-command', status: 'working', current_task: 'メール送信中 (142/500)', tasks_today: 142, character_type: 'worker' },
  { agent_id: 'apo-voice', agent_name: 'Voice Agent', department_id: null, project_id: 'apo-command', status: 'working', current_task: '田中様に架電中...', tasks_today: 28, character_type: 'apo' },
  { agent_id: 'apo-analyst', agent_name: 'Analyst Agent', department_id: null, project_id: 'apo-command', status: 'idle', current_task: '次の分析まで待機中', tasks_today: 3, character_type: 'general' },

  { agent_id: 'tiktok-design', agent_name: 'デザインエージェント', department_id: null, project_id: 'tiktok', status: 'working', current_task: 'サムネイルを生成中...', tasks_today: 5, character_type: 'design' },
  { agent_id: 'tiktok-worker', agent_name: '作業エージェント', department_id: null, project_id: 'tiktok', status: 'working', current_task: '動画を投稿スケジュール中...', tasks_today: 3, character_type: 'worker' },

  { agent_id: 'note-design', agent_name: 'デザインエージェント', department_id: null, project_id: 'note', status: 'idle', current_task: '企画待ち...', tasks_today: 0, character_type: 'design' },
  { agent_id: 'note-worker', agent_name: '作業エージェント', department_id: null, project_id: 'note', status: 'idle', current_task: '企画待ち...', tasks_today: 0, character_type: 'worker' },
];

export const MOCK_ACTIVITY_LOG: ActivityLog[] = [
  { agent_id: 'general-agent', agent_name: '総務エージェント', department_id: 'general', project_id: null, message: '売上データを更新しました', level: 'info', created_at: new Date().toISOString() },
  { agent_id: 'planning-1', agent_name: '企画エージェントA', department_id: 'planning', project_id: null, message: 'TikTokトレンド「AI革命」を検出', level: 'info', created_at: new Date().toISOString() },
  { agent_id: 'audit-agent', agent_name: '監査エージェント', department_id: 'audit', project_id: null, message: '[APO-COMMAND] 件名テスト要承認', level: 'warning', created_at: new Date().toISOString() },
  { agent_id: 'apo-voice', agent_name: 'Voice Agent', department_id: null, project_id: 'apo-command', message: '田中様（ABC株式会社）アポ確定！', level: 'success', created_at: new Date().toISOString() },
  { agent_id: 'apo-outreach', agent_name: 'Outreach Agent', department_id: null, project_id: 'apo-command', message: 'メール50通送信完了', level: 'success', created_at: new Date().toISOString() },
  { agent_id: 'apo-research', agent_name: 'Research Agent', department_id: null, project_id: 'apo-command', message: '新規リード23件を取得しました', level: 'success', created_at: new Date().toISOString() },
  { agent_id: 'tiktok-design', agent_name: 'デザインエージェント', department_id: null, project_id: 'tiktok', message: 'サムネイル3枚を生成完了', level: 'info', created_at: new Date().toISOString() },
  { agent_id: 'audit-agent', agent_name: '監査エージェント', department_id: 'audit', project_id: null, message: 'ドメインスコア: 正常', level: 'info', created_at: new Date().toISOString() },
];

export const MOCK_KPI: Record<string, KPIValue> = {
  monthly_revenue: { key: 'monthly_revenue', value: 450000, label: '今月総売上', unit: '円' },
  active_projects: { key: 'active_projects', value: 3, label: '進行中PJ', unit: '件' },
  appointments_today: { key: 'appointments_today', value: 3, label: '本日アポ', unit: '件' },
  emails_sent: { key: 'emails_sent', value: 142, label: 'メール送信', unit: '通' },
  open_rate: { key: 'open_rate', value: 31, label: '開封率', unit: '%' },
  calls_made: { key: 'calls_made', value: 28, label: '架電数', unit: '件' },
  monthly_apo: { key: 'monthly_apo', value: 47, label: '月間アポ', unit: '件' },
  stripe_revenue: { key: 'stripe_revenue', value: 320000, label: 'Stripe', unit: '円' },
  note_revenue: { key: 'note_revenue', value: 130000, label: 'Note', unit: '円' },
  pending_approvals: { key: 'pending_approvals', value: 2, label: '承認待ち', unit: '件' },
};

export const MOCK_AUDIT_REPORTS: AuditReport[] = [
  {
    id: '1',
    project_id: 'apo-command',
    report_type: 'approval_needed',
    title: 'メール件名A/Bテスト結果',
    content: '件名Aの開封率32%に対し件名Bは18%。件名Aの継続を推奨します。',
    status: 'pending',
    priority: 'high',
    created_at: new Date().toISOString(),
  },
  {
    id: '2',
    project_id: 'tiktok',
    report_type: 'info',
    title: '今週の動画3本完成',
    content: 'スケジュール通り完成。投稿待ち。',
    status: 'pending',
    priority: 'low',
    created_at: new Date().toISOString(),
  },
];

const LOG_TEMPLATES = [
  { agent_id: 'general-agent', agent_name: '総務エージェント', messages: [
    { message: '売上データを更新しました', level: 'info' as const },
    { message: '月次レポートを生成完了', level: 'success' as const },
  ]},
  { agent_id: 'planning-1', agent_name: '企画エージェントA', messages: [
    { message: 'TikTokトレンドを分析完了', level: 'info' as const },
    { message: '新規企画案を提出しました', level: 'success' as const },
  ]},
  { agent_id: 'audit-agent', agent_name: '監査エージェント', messages: [
    { message: 'コンプライアンスチェック完了', level: 'success' as const },
    { message: 'スパムスコアが上昇中', level: 'warning' as const },
  ]},
  { agent_id: 'apo-voice', agent_name: 'Voice Agent', messages: [
    { message: 'ABC株式会社とのアポ獲得!', level: 'success' as const },
    { message: '架電5件完了', level: 'info' as const },
  ]},
  { agent_id: 'apo-outreach', agent_name: 'Outreach Agent', messages: [
    { message: 'メール50通送信完了', level: 'success' as const },
    { message: 'バウンスメール3件検出', level: 'warning' as const },
  ]},
];

export function generateRandomLog(): ActivityLog {
  const t = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
  const m = t.messages[Math.floor(Math.random() * t.messages.length)];
  return {
    agent_id: t.agent_id,
    agent_name: t.agent_name,
    department_id: null,
    project_id: null,
    message: m.message,
    level: m.level,
    created_at: new Date().toISOString(),
  };
}
