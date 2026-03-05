# AI会社ダッシュボード - プロジェクトスキルシート

## 1. プロジェクト概要

Minecraft風ピクセルアートをデザインテーマとした、AI会社のリアルタイム経営ダッシュボードです。
AIエージェントが部署やプロジェクトに所属し、タスクを自律的に実行する様子をビジュアルで管理できます。

---

## 2. 技術スタック

| カテゴリ | 技術 | バージョン |
|---------|------|-----------|
| UIフレームワーク | React | 18.3.1 |
| 言語 | TypeScript | 5.5.3 |
| ビルドツール | Vite | 5.4.2 |
| ルーティング | React Router | 7.13.1 |
| 状態管理 | Zustand | 5.0.11 |
| バックエンド/DB | Supabase | 2.57.4 |
| アニメーション | Framer Motion | 11.18.2 |
| CSSフレームワーク | Tailwind CSS | 3.4.1 |
| アイコン | Lucide React | 0.344.0 |

---

## 3. デザインシステム

### 3.1 テーマ: Minecraft風ピクセルアート

- **フォント:** `Press Start 2P`（レトロピクセルフォント）
- **ベースサイズ:** 14px
- **テキストシャドウ:** `2px 2px rgba(0,0,0,0.7)`
- **画像レンダリング:** `crisp-edges`（ピクセルパーフェクト描画）

### 3.2 カラーパレット

```
--mc-grass-top:      #5d9e2f    (草ブロック上面)
--mc-grass-side:     #7ab648    (草ブロック側面)
--mc-dirt:           #8B6340    (土ブロック)
--mc-stone:          #828282    (石ブロック)
--mc-stone-dark:     #5a5a5a    (暗い石)
--mc-wood-plank:     #9d7a4a    (木材ブロック)
--mc-wood-dark:      #7a5c35    (暗い木材)
--mc-cobblestone:    #6e6e6e    (丸石)
--mc-brick:          #9e4a2e    (レンガ)
--mc-brick-dark:     #7a3520    (暗いレンガ)
--mc-glass:          rgba(180, 220, 255, 0.3) (ガラス)
--mc-gold-block:     #f0c030    (金ブロック)
--mc-diamond-block:  #5de0e0    (ダイヤブロック)
--mc-redstone:       #c41010    (レッドストーン)
--mc-water:          rgba(30, 80, 180, 0.7) (水)
--mc-sky:            #1a1a2e    (夜空)
--mc-hud-bg:         rgba(0,0,0,0.7) (HUD背景)
```

### 3.3 UIコンポーネントクラス

| クラス名 | 説明 |
|---------|------|
| `.mc-btn` | Minecraft風3Dボタン（ボーダーシフトでホバー/アクティブ表現） |
| `.mc-btn-primary` | 緑色ボタン |
| `.mc-btn-danger` | 赤色ボタン |
| `.mc-btn-gold` | 金色ボタン |
| `.mc-panel` | 明るいグレーのベベルエッジパネル |
| `.mc-panel-dark` | 暗い半透明パネル |
| `.mc-slot` | インベントリスロット風表示枠 |
| `.mc-input` | 暗い背景の入力欄 |
| `.mc-progress-bar` | HPバー風プログレスバー |

### 3.4 ブロックテクスチャ/フロアパターン

| クラス名 | テクスチャ |
|---------|-----------|
| `.block-grass` | 草ブロック（クロスハッチ） |
| `.block-stone` | 石レンガパターン |
| `.block-brick` | 赤レンガパターン |
| `.block-wood` | 木目パターン |
| `.floor-cobblestone` | 丸石パターン |
| `.floor-gold` | 金の光沢パターン |
| `.bg-night-sky` | 星空の夜景背景 |

### 3.5 アニメーション

| アニメーション | 説明 |
|-------------|------|
| `mc-walk` | キャラクター歩行（Y軸移動 + 回転） |
| `flicker` | トーチの揺らぎ効果（opacity変化） |
| `torch-light` | 放射状グラデーションの照明効果 |
| 星空エフェクト | `.bg-night-sky::before` 10個の放射グラデーション |

---

## 4. 型定義

### 4.1 Department（部署）

```typescript
interface Department {
  id: string;                           // 'president' | 'general' | 'planning' | 'audit'
  name: string;                         // 日本語名称
  label: string;                        // 役割説明
  color: string;                        // テーマカラー（16進数）
  emoji: string;                        // 部署絵文字
  floorType: 'gold' | 'wood' | 'stone' | 'brick' | 'grass';
}
```

### 4.2 Project（プロジェクト）

```typescript
interface Project {
  id: string;                           // 'apo-command' | 'tiktok' | 'note'
  name: string;                         // プロジェクト名
  label: string;                        // プロジェクト説明
  status: 'active' | 'planning' | 'paused';
  color: string;
  emoji: string;
  description: string;
}
```

### 4.3 AgentStatus（エージェント状態）

```typescript
interface AgentStatus {
  agent_id: string;                     // 一意のエージェントID
  agent_name: string;                   // 表示名
  department_id: string | null;         // 所属部署
  project_id: string | null;            // 所属プロジェクト
  status: 'working' | 'idle' | 'alert';
  current_task: string;                 // 現在のタスク
  tasks_today: number;                  // 本日のタスク数
  character_type: CharacterType;        // キャラクタータイプ
}
```

### 4.4 ActivityLog（アクティビティログ）

```typescript
interface ActivityLog {
  id?: string;
  agent_id: string;
  agent_name: string;
  department_id: string | null;
  project_id: string | null;
  message: string;
  level: 'success' | 'info' | 'warning' | 'error';
  created_at: string;                   // ISO 8601タイムスタンプ
}
```

### 4.5 その他の型

```typescript
interface KPIValue {
  key: string;
  value: number;
  label: string;
  unit: string;                         // '¥' | '%' | '件' 等
}

interface Instruction {
  id: string;
  target_type: 'department' | 'project';
  target_id: string;
  content: string;
  status: 'pending' | 'acknowledged' | 'completed';
  created_at: string;
}

interface AuditReport {
  id: string;
  project_id: string;
  report_type: 'approval_needed' | 'info' | 'warning';
  title: string;
  content: string;
  status: 'pending' | 'approved' | 'rejected';
  priority: 'high' | 'medium' | 'low';
  created_at: string;
}

type CharacterType = 'president' | 'general' | 'planning' | 'audit'
                   | 'apo' | 'design' | 'worker';
```

---

## 5. モックデータ仕様

### 5.1 部署（4部署）

| ID | 名前 | フロア | 絵文字 |
|----|------|--------|--------|
| president | 社長室 | gold | 👑 |
| general | 総務部 | wood | 📊 |
| planning | 企画部 | stone | 💡 |
| audit | 監査部 | brick | 🛡️ |

### 5.2 プロジェクト（3件）

| ID | 名前 | ステータス | 絵文字 |
|----|------|-----------|--------|
| apo-command | APO-COMMAND | active | 📞 |
| tiktok | TikTok企画 | active | 🎵 |
| note | Note企画 | planning | 📝 |

### 5.3 エージェント（14体）

**部署所属:**
- 社長室: 社長AI (president)
- 総務部: 総務AI (general)
- 企画部: 企画リーダー, トレンド分析AI, コンテンツAI (planning)
- 監査部: 監査AI (audit)

**プロジェクト所属:**
- APO-COMMAND: Orchestrator, Research, Outreach, Voice, Analyst (5体)
- TikTok企画: Design, Worker (2体)
- Note企画: Design, Worker (2体)

### 5.4 KPI初期値

| キー | 値 | 単位 |
|-----|------|-----|
| monthly_revenue | 450,000 | ¥ |
| active_projects | 3 | 件 |
| appointments_today | 3 | 件 |
| emails_sent | 142 | 通 |
| open_rate | 31 | % |
| calls_made | 28 | 件 |
| monthly_apo | 47 | 件 |
| stripe_revenue | 320,000 | ¥ |
| note_revenue | 130,000 | ¥ |
| pending_approvals | 2 | 件 |

### 5.5 自動ログ生成

`generateRandomLog()` がランダムなエージェントとメッセージテンプレートからログを生成。
`useCompanyData` フック内で **8秒ごと** に自動実行。

---

## 6. 状態管理（Zustand ストア）

### ストア名: `useCompanyStore`

**状態:**

```typescript
{
  departments: Department[]              // 全部署
  projects: Project[]                    // 全プロジェクト
  agentStatus: AgentStatus[]            // 全エージェントの状態
  activityLog: ActivityLog[]            // 最新ログ（最大100件）
  kpiSummary: Record<string, KPIValue>  // KPI辞書
  instructions: Instruction[]            // 指示一覧
  auditReports: AuditReport[]           // 監査レポート
  selectedAgentId: string | null        // 選択中のエージェント
  connectionStatus: 'connected' | 'disconnected' | 'connecting'
}
```

**アクション:**

| メソッド | 説明 |
|---------|------|
| `loadMockData()` | モックデータで初期化 |
| `setSelectedAgent(id)` | エージェント選択 |
| `setConnectionStatus(status)` | 接続状態を更新 |
| `updateAgent(agent)` | エージェント状態を更新 |
| `addActivityLog(log)` | ログ追加（100件超で古いものを削除） |
| `updateKPI(kpi)` | KPI値を更新 |
| `updateInstructions(payload)` | 指示の変更を反映 |
| `updateAuditReports(payload)` | 監査レポートの変更を反映 |
| `addInstruction(instruction)` | 新しい指示を追加 |
| `approveReport(id)` | 監査レポートを承認 |
| `rejectReport(id)` | 監査レポートを却下 |

---

## 7. Supabase連携

### 7.1 接続情報

```
VITE_SUPABASE_URL     → Supabaseプロジェクト URL
VITE_SUPABASE_ANON_KEY → Supabase匿名キー
```

`src/lib/supabase.ts` でシングルトンクライアントを作成。

### 7.2 データベーステーブル

#### agent_status

| カラム | 型 | 説明 |
|-------|------|------|
| id | uuid (PK) | 自動生成 |
| agent_id | text (UNIQUE) | エージェント識別子 |
| agent_name | text | 表示名 |
| status | text | working / idle / alert |
| current_task | text | 現在のタスク |
| tasks_today | integer | 本日タスク数 |
| success_rate | integer | 成功率 |
| role | text | 役割 |
| department_id | text | 所属部署ID |
| updated_at | timestamptz | 更新日時 |

#### activity_log

| カラム | 型 | 説明 |
|-------|------|------|
| id | uuid (PK) | 自動生成 |
| agent_id | text | エージェントID |
| agent_name | text | エージェント名 |
| message | text | ログメッセージ |
| level | text | success / info / warning / error |
| created_at | timestamptz | 作成日時 |

#### kpi_summary

| カラム | 型 | 説明 |
|-------|------|------|
| id | uuid (PK) | 自動生成 |
| appointments_today | integer | 本日のアポ件数 |
| emails_sent | integer | 送信メール数 |
| open_rate | numeric | 開封率 |
| calls_made | integer | 架電数 |
| apo_rate | numeric | アポ率 |
| monthly_total | integer | 月間合計 |
| uptime_hours | numeric | 稼働時間 |
| updated_at | timestamptz | 更新日時 |

#### projects

| カラム | 型 | 説明 |
|-------|------|------|
| id | uuid (PK) | 自動生成 |
| project_id | text (UNIQUE) | プロジェクト識別子 |
| name | text | プロジェクト名 |
| emoji | text | 絵文字 |
| color | text | テーマカラー |
| progress | integer | 進捗率 |
| status | text | active / planning / paused |
| updated_at | timestamptz | 更新日時 |

### 7.3 RLS（行レベルセキュリティ）

全テーブルでRLSが有効化済み。認証済みユーザーのみアクセス可能。

### 7.4 リアルタイムチャネル

| チャネル名 | テーブル | イベント |
|-----------|---------|---------|
| agent-updates | agent_status | INSERT / UPDATE / DELETE |
| log-updates | activity_log | INSERT |
| kpi-updates | kpi_summary | UPDATE |
| instruction-updates | instructions | INSERT / UPDATE / DELETE |
| audit-updates | audit_reports | INSERT / UPDATE / DELETE |

### 7.5 データフロー

```
ユーザー操作
    ↓
Reactコンポーネント（UI）
    ↓
Zustandストア（状態管理）
    ↓
Supabaseクライアント（API呼び出し）
    ↓
Supabaseバックエンド（データベース）
    ↓
リアルタイムチャネル（プッシュ更新）
    ↓
ストア更新 → コンポーネント再レンダリング
```

---

## 8. コンポーネントカタログ

### 8.1 Worldコンポーネント（ゲーム世界）

| コンポーネント | ファイル | 説明 |
|-------------|---------|------|
| DepartmentRoom | `World/DepartmentRoom.tsx` | 部署の「部屋」表示。フロアパターン、エージェント、トーチライト |
| ProjectRoom | `World/ProjectRoom.tsx` | プロジェクトの部屋表示。ステータスバッジ、丸石フロア |
| RoomSign | `World/RoomSign.tsx` | 部屋の看板（絵文字 + 名前） |
| GrassPath | `World/GrassPath.tsx` | 草の装飾パス（水平/垂直） |

### 8.2 Characterコンポーネント（キャラクター）

| コンポーネント | ファイル | 説明 |
|-------------|---------|------|
| CharacterSprite | `Character/CharacterSprite.tsx` | 8x11ピクセルのSVGキャラクター（7タイプ） |
| AgentCharacter | `Character/AgentCharacter.tsx` | キャラクター + アニメーション + 吹き出し |
| SpeechBubble | `Character/SpeechBubble.tsx` | タスク表示用の吹き出し |

### 8.3 Dashboardコンポーネント（ダッシュボード）

| コンポーネント | ファイル | 説明 |
|-------------|---------|------|
| KPIPanel | `Dashboard/KPIPanel.tsx` | 8つのKPI指標を2列グリッドで表示 |
| ActivityFeed | `Dashboard/ActivityFeed.tsx` | レベル別色分けのアクティビティログ |
| InstructionPanel | `Dashboard/InstructionPanel.tsx` | 部署/PJへの指示送信フォーム |
| DiscordPanel | `Dashboard/DiscordPanel.tsx` | Discordチャンネル接続状態 |

### 8.4 Layoutコンポーネント（レイアウト）

| コンポーネント | ファイル | 説明 |
|-------------|---------|------|
| Header | `Layout/Header.tsx` | ロゴ、LIVE/OFFLINE表示、Discord状態 |
| BackButton | `Layout/BackButton.tsx` | 「会社に戻る」ナビゲーション |
| ConnectionStatus | `Layout/ConnectionStatus.tsx` | Wifi接続インジケーター |

---

## 9. ページ一覧とルーティング

| パス | ページ | 説明 |
|-----|-------|------|
| `/` | CompanyMapPage | メインダッシュボード。部署/PJの部屋 + サイドバー |
| `/dept/president` | PresidentRoomPage | 社長室。承認/却下、指示履歴 |
| `/dept/general-affairs` | GeneralAffairsPage | 総務部。売上グラフ、ツール管理 |
| `/dept/planning` | PlanningPage | 企画部。トレンド分析、エージェント議論 |
| `/dept/audit` | AuditPage | 監査部。プロジェクト監査、課題管理 |
| `/project/apo-command` | ApoCommandPage | APO-COMMAND。5エージェント、KPI |
| `/project/tiktok` | TikTokProjectPage | TikTok企画。動画制作、パフォーマンス |
| `/project/note` | NoteProjectPage | Note企画。記事パイプライン、収益目標 |

---

## 10. キャラクターシステム

### 7タイプのピクセルキャラクター

各キャラクターは **8x11ピクセル** のSVGで描画。固有のカラーパレットを持つ。

| タイプ | 用途 | メインカラー |
|-------|------|------------|
| president | 社長AI | ゴールド (#f0c030) |
| general | 総務AI | グリーン (#4ade80) |
| planning | 企画AI | ブルー (#60a5fa) |
| audit | 監査AI | レッド (#f87171) |
| apo | APOプロジェクトAI | シアン (#22d3ee) |
| design | デザインAI | パープル (#c084fc) |
| worker | ワーカーAI | オレンジ (#fb923c) |

### アニメーション

- **歩行アニメーション:** `working` 状態時に Y軸移動 `[0, -2, 0]`
- **緑色パルス:** `working` 状態のインジケーター
- **吹き出し表示:** `working` 時にタスク名を表示

---

## 11. フック一覧

| フック | ファイル | 説明 |
|------|---------|------|
| `useCompanyData` | `hooks/useCompanyData.ts` | モックデータ初期化 + 8秒ごとの自動ログ生成 |
| `useRealtimeData` | `hooks/useRealtimeData.ts` | Supabaseリアルタイム購読（5チャネル）。切断時はモックデータにフォールバック |

---

## 12. レスポンシブ設計

- Tailwind CSSのブレークポイントを使用
- メインダッシュボード: 2カラムレイアウト（メイン + サイドバー）
- カスタムスクロールバー（6px幅、木材カラー）
- モバイル対応: グリッドの自動折り返し

---

## 13. マイグレーション履歴

| ファイル名 | 内容 |
|-----------|------|
| `20260227031346_create_apo_command_tables.sql` | agent_status, activity_log, kpi_summary テーブル作成。RLS有効化 |
| `20260228130539_add_agent_fields_and_projects_table.sql` | agent_status にカラム追加、projects テーブル作成 |

---

## 14. ディレクトリ構成

```
src/
├── App.tsx                         # ルーティング定義
├── main.tsx                        # エントリーポイント
├── index.css                       # グローバルスタイル（MC風デザインシステム）
├── vite-env.d.ts                   # Vite型定義
├── components/
│   ├── Character/
│   │   ├── AgentCharacter.tsx      # エージェント表示 + アニメーション
│   │   ├── CharacterSprite.tsx     # 8x11ピクセルSVGキャラクター
│   │   └── SpeechBubble.tsx        # タスク吹き出し
│   ├── Dashboard/
│   │   ├── ActivityFeed.tsx        # アクティビティログ
│   │   ├── DiscordPanel.tsx        # Discord接続パネル
│   │   ├── InstructionPanel.tsx    # 指示送信フォーム
│   │   └── KPIPanel.tsx            # KPI指標パネル
│   ├── Layout/
│   │   ├── BackButton.tsx          # 戻るボタン
│   │   ├── ConnectionStatus.tsx    # 接続状態表示
│   │   └── Header.tsx              # ヘッダー
│   └── World/
│       ├── DepartmentRoom.tsx      # 部署の部屋
│       ├── GrassPath.tsx           # 草の装飾パス
│       ├── ProjectRoom.tsx         # プロジェクトの部屋
│       └── RoomSign.tsx            # 部屋の看板
├── data/
│   └── mockData.ts                 # モックデータ定義
├── hooks/
│   ├── useCompanyData.ts           # データ初期化フック
│   └── useRealtimeData.ts          # リアルタイム購読フック
├── lib/
│   └── supabase.ts                 # Supabaseクライアント
├── pages/
│   ├── ApoCommandPage.tsx          # APO-COMMANDプロジェクト
│   ├── AuditPage.tsx               # 監査部
│   ├── CompanyMapPage.tsx          # メインダッシュボード
│   ├── GeneralAffairsPage.tsx      # 総務部
│   ├── NoteProjectPage.tsx         # Note企画
│   ├── PlanningPage.tsx            # 企画部
│   ├── PresidentRoomPage.tsx       # 社長室
│   └── TikTokProjectPage.tsx       # TikTok企画
├── stores/
│   └── companyStore.ts             # Zustandストア
└── types/
    └── index.ts                    # 型定義
```

---

## 15. 主要機能一覧

1. **部署管理** - 4部署のエージェント状態をリアルタイム表示
2. **プロジェクト管理** - 3プロジェクトの進捗・ステータス管理
3. **エージェントダッシュボード** - 14体のAIエージェントの稼働状況
4. **KPIモニタリング** - 10以上の指標をリアルタイム追跡
5. **アクティビティフィード** - レベル別色分けのライブログ
6. **承認ワークフロー** - 監査レポートの承認/却下
7. **指示パネル** - 部署・プロジェクトへの指令送信
8. **Discord連携** - チャンネル接続状態の表示
9. **Minecraft風UI** - ピクセルアートのキャラクター・ブロックテクスチャ
10. **リアルタイム同期** - Supabaseリアルタイムチャネルによるライブ更新
