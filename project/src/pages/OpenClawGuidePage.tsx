import { useState } from 'react';
import { ChevronDown, ChevronRight, Copy, Check } from 'lucide-react';
import BackButton from '../components/Layout/BackButton';

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Section({ id, title, children, defaultOpen = false }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div id={id} className="mc-panel-dark">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-2 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
      >
        {open ? <ChevronDown size={14} className="text-[#ffd700] shrink-0" /> : <ChevronRight size={14} className="text-[#ffd700] shrink-0" />}
        <span className="text-[14px] mc-text text-[#ffd700]">{title}</span>
      </button>
      {open && <div className="mt-4 space-y-3">{children}</div>}
    </div>
  );
}

function CodeBlock({ children, lang }: { children: string; lang?: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(children);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="relative group">
      {lang && (
        <div className="text-[10px] text-white/30 absolute top-1 left-2">{lang}</div>
      )}
      <button
        onClick={handleCopy}
        className="absolute top-1 right-1 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid #555', borderRadius: '2px', cursor: 'pointer' }}
      >
        {copied ? <Check size={12} className="text-green-400" /> : <Copy size={12} className="text-white/50" />}
      </button>
      <pre
        className="overflow-x-auto text-[11px] leading-relaxed p-3 pt-5 scrollbar-thin"
        style={{
          backgroundColor: 'rgba(0,0,0,0.6)',
          border: '2px solid #333',
          color: '#a0ff80',
          fontFamily: "'Courier New', monospace',",
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-all',
        }}
      >
        {children}
      </pre>
    </div>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="text-[12px] text-white/80 leading-relaxed" style={{ fontFamily: "'Courier New', monospace" }}>{children}</p>;
}

function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="text-[13px] mc-text text-[#00d4ff] mt-2">{children}</h3>;
}

function Table({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-[11px]" style={{ borderCollapse: 'collapse', fontFamily: "'Courier New', monospace" }}>
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className="text-left p-2 text-[#ffd700]" style={{ borderBottom: '2px solid #555', whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className="p-2 text-white/70" style={{ borderBottom: '1px solid #333', whiteSpace: 'nowrap' }}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Badge({ children, color = '#ffd700' }: { children: React.ReactNode; color?: string }) {
  return (
    <span
      className="text-[10px] px-2 py-0.5 inline-block"
      style={{ backgroundColor: color + '22', border: `1px solid ${color}`, color }}
    >
      {children}
    </span>
  );
}

function TocItem({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="block text-[12px] text-[#00d4ff] hover:text-[#ffd700] transition-colors py-0.5"
      style={{ textDecoration: 'none', fontFamily: "'Courier New', monospace" }}
      onClick={(e) => {
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      }}
    >
      {children}
    </a>
  );
}

export default function OpenClawGuidePage() {
  return (
    <div className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky">
      <div className="relative z-10 p-4 space-y-4 max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3">
          <BackButton />
          <span className="text-[16px] mc-text text-[#ffd700]">OpenClaw Guide</span>
        </div>

        {/* Title Card */}
        <div className="mc-panel-dark text-center py-6 space-y-2">
          <div className="text-[18px] mc-text text-[#ffd700]">OpenClaw</div>
          <div className="text-[13px] mc-text text-white">マルチエージェント AIカンパニー 構築スキルガイド</div>
          <div className="flex items-center justify-center gap-3 mt-3 flex-wrap">
            <Badge>v2026.2.23</Badge>
            <Badge color="#5865F2">Discord</Badge>
            <Badge color="#a0ff80">zai/glm-5</Badge>
            <Badge color="#ef4444">Windows (PowerShell)</Badge>
          </div>
        </div>

        {/* Table of Contents */}
        <div className="mc-panel-dark">
          <div className="text-[14px] mc-text text-[#ffd700] mb-3">目次</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
            <TocItem href="#sec-1">1. 前提条件</TocItem>
            <TocItem href="#sec-7">7. SOUL.md 作成</TocItem>
            <TocItem href="#sec-2">2. 全体アーキテクチャ</TocItem>
            <TocItem href="#sec-8">8. AGENTS.md 作成</TocItem>
            <TocItem href="#sec-3">3. インストールと初期設定</TocItem>
            <TocItem href="#sec-9">9. cronジョブ設定</TocItem>
            <TocItem href="#sec-4">4. Discordサーバーの準備</TocItem>
            <TocItem href="#sec-10">10. 起動と動作確認</TocItem>
            <TocItem href="#sec-5">5. Discord Bot作成（7体）</TocItem>
            <TocItem href="#sec-11">11. トラブルシューティング</TocItem>
            <TocItem href="#sec-6">6. openclaw.json 設定</TocItem>
            <TocItem href="#sec-12">12. 設計上の注意点</TocItem>
          </div>
        </div>

        {/* Section 1 */}
        <Section id="sec-1" title="1. 前提条件" defaultOpen>
          <P>以下がインストール・設定済みであること：</P>
          <div className="space-y-2">
            <div className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
              <span className="text-[12px] text-[#a0ff80]">Node.js 22以上</span>
              <span className="text-[11px] text-white/50 mt-1">node --version で確認</span>
            </div>
            <div className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
              <span className="text-[12px] text-[#a0ff80]">OpenClaw インストール済み</span>
              <CodeBlock lang="powershell">{`iwr -useb https://openclaw.ai/install.ps1 | iex
openclaw onboard --install-daemon`}</CodeBlock>
            </div>
            <div className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
              <span className="text-[12px] text-[#a0ff80]">zai（Z.AI）APIキー</span>
              <span className="text-[11px] text-white/50 mt-1">onboard時に設定済み</span>
            </div>
            <div className="mc-slot p-3 flex-col items-start" style={{ width: '100%', height: 'auto' }}>
              <span className="text-[12px] text-[#a0ff80]">Discord アカウント</span>
              <span className="text-[11px] text-white/50 mt-1">サーバー管理権限が必要</span>
            </div>
          </div>
        </Section>

        {/* Section 2 */}
        <Section id="sec-2" title="2. 全体アーキテクチャ">
          <H3>組織構成</H3>
          <CodeBlock>{`CEO（人間）
  └── COO Bot（総指揮官）
        ├── リサーチャー Bot（情報調査）
        ├── プランナー Bot（企画立案）
        ├── クリエイティブ Bot（制作）
        ├── 実務 Bot（オペレーション）
        └── コーダー Bot（開発）
  └── 監査 Bot（品質管理・全部署監視）`}</CodeBlock>

          <H3>設計思想</H3>
          <div className="space-y-1">
            <P>- 7つの独立したDiscord Botが1つのOpenClaw Gatewayで管理される</P>
            <P>- 各Botは専用のワークスペースとペルソナ（SOUL.md）を持つ</P>
            <P>- CEOは #ceo-指示 に書き込むだけ。COOが自動的に各部署に展開する</P>
            <P>- 全ての成果物は監査Botの審査（8/10点以上）を通過してから公開される</P>
            <P>- 4重のループ防止機構で無限会話を抑制する</P>
          </div>

          <H3>チャンネル設計</H3>
          <Table
            headers={['カテゴリ', 'チャンネル名', '用途']}
            rows={[
              ['社長室', '#ceo-指示', 'CEOが指示を書く'],
              ['社長室', '#ceo-承認', '最終承認・監査結果の共有'],
              ['社長室', '#coo-報告', 'COOからCEOへの進捗報告'],
              ['office', '#全メンバー議論部屋', '全体議論（メンション必須）'],
              ['office', '#リサーチャー報告', 'リサーチ結果の投稿'],
              ['office', '#プランナー報告', '企画案の投稿'],
              ['office', '#クリエイティブ報告', '制作物の投稿'],
              ['office', '#実務報告', '作業結果の投稿'],
              ['office', '#コーダー報告', 'コード成果物の投稿'],
              ['office', '#監査内容', '監査結果の記録'],
              ['office', '#親睦雑談部屋', '自由な交流（メンション必須）'],
              ['office', '#system-エラー', 'エラー報告'],
            ]}
          />
        </Section>

        {/* Section 3 */}
        <Section id="sec-3" title="3. ステップ1：インストールと初期設定">
          <P>既にOpenClawがインストール・onboard済みの前提で進める。未実施の場合：</P>
          <CodeBlock lang="powershell">{`# インストール
iwr -useb https://openclaw.ai/install.ps1 | iex

# 初期設定ウィザード
openclaw onboard --install-daemon

# 動作確認
openclaw gateway status
openclaw dashboard`}</CodeBlock>
          <P>onboard時にzai（Z.AI）のAPIキーを設定し、プロバイダーとして登録する。</P>
        </Section>

        {/* Section 4 */}
        <Section id="sec-4" title="4. ステップ2：Discordサーバーの準備">
          <H3>4-1. サーバーの作成</H3>
          <P>Discordで新しいサーバーを作成する（例：AI-Office）。</P>

          <H3>4-2. カテゴリとチャンネルの作成</H3>
          <CodeBlock>{`📁 社長室
  #ceo-指示
  #ceo-承認
  #coo-報告

📁 office
  #全メンバー議論部屋
  #リサーチャー報告
  #プランナー報告
  #クリエイティブ報告
  #実務報告
  #コーダー報告
  #監査内容
  #親睦雑談部屋
  #system-エラー`}</CodeBlock>

          <H3>4-3. チャンネルIDの取得</H3>
          <P>1. Discordの 設定 &gt; 詳細設定 &gt; 開発者モード を ON</P>
          <P>2. 各チャンネル名を右クリック &gt; 「チャンネルIDをコピー」</P>
          <P>3. 以下の形式でメモしておく：</P>
          <CodeBlock>{`CH_CEO_SHIJI=（#ceo-指示のID）
CH_CEO_SHOUNIN=（#ceo-承認のID）
CH_COO_HOUKOKU=（#coo-報告のID）
CH_ZENIN_GIRON=（#全メンバー議論部屋のID）
CH_RESEARCHER_HOUKOKU=（#リサーチャー報告のID）
CH_PLANNER_HOUKOKU=（#プランナー報告のID）
CH_CREATIVE_HOUKOKU=（#クリエイティブ報告のID）
CH_JITSUMU_HOUKOKU=（#実務報告のID）
CH_CODER_HOUKOKU=（#コーダー報告のID）
CH_KANSA_NAIYOU=（#監査内容のID）
CH_SHINBOKU=（#親睦雑談部屋のID）
CH_SYSTEM_ERROR=（#system-エラーのID）`}</CodeBlock>

          <H3>4-4. ギルドIDの取得</H3>
          <P>サーバー名を右クリック &gt; 「サーバーIDをコピー」</P>
        </Section>

        {/* Section 5 */}
        <Section id="sec-5" title="5. ステップ3：Discord Botの作成（7体）">
          <H3>7つのBotを作成する</H3>
          <P>Discord Developer Portal で以下の7つのApplicationを作成する：</P>
          <Table
            headers={['Bot名', '用途']}
            rows={[
              ['COO', '総指揮官'],
              ['監査', '品質管理'],
              ['リサーチャー', '情報調査'],
              ['プランナー', '企画立案'],
              ['クリエイティブ', '制作'],
              ['実務', 'オペレーション'],
              ['コーダー', '開発'],
            ]}
          />

          <H3>各Botの作成手順（7回繰り返す）</H3>
          <div className="space-y-1">
            <P>1. Developer Portal &gt; New Application &gt; 名前を入力 &gt; 作成</P>
            <P>2. 左メニュー Bot を開く</P>
            <P>3. <span className="text-[#ef4444]">重要：Privileged Gateway Intents を全てONにする</span></P>
            <div className="ml-4 space-y-0.5">
              <P>- PRESENCE INTENT → ON</P>
              <P>- SERVER MEMBERS INTENT → ON</P>
              <P>- MESSAGE CONTENT INTENT → ON（<span className="text-[#ef4444]">OFFだとメンション検知が動かない</span>）</P>
            </div>
            <P>4. Reset Token &gt; トークンをコピーして安全に保管</P>
            <P>5. OAuth2 &gt; URL Generator</P>
            <div className="ml-4 space-y-0.5">
              <P>- SCOPES: bot にチェック</P>
              <P>- BOT PERMISSIONS: Send Messages, Read Message History, View Channels, Manage Threads</P>
              <P>- 生成されたURLでBotをサーバーに招待</P>
            </div>
          </div>
          <div className="mc-slot p-3" style={{ width: '100%', height: 'auto', borderColor: '#ffd700' }}>
            <span className="text-[12px] text-[#ffd700]">全7体分のトークンをメモしておくこと！</span>
          </div>
        </Section>

        {/* Section 6 */}
        <Section id="sec-6" title="6. ステップ4：openclaw.json の設定">
          <H3>6-1. ワークスペースの一括作成</H3>
          <CodeBlock lang="powershell">{`$agents = @("coo", "audit", "researcher", "planner", "creative", "operations", "coder")
foreach ($agent in $agents) {
    New-Item -ItemType Directory -Path "$HOME\\.openclaw\\workspace-$agent" -Force
    New-Item -ItemType Directory -Path "$HOME\\.openclaw\\agents\\$agent\\agent" -Force
}`}</CodeBlock>

          <H3>6-2. openclaw.json の編集</H3>
          <CodeBlock lang="powershell">{`notepad "$HOME\\.openclaw\\openclaw.json"`}</CodeBlock>
          <P>以下のJSON全体をコピーして貼り付ける。置換が必要な箇所：</P>
          <div className="space-y-0.5 mb-2">
            <P>- YOUR_GUILD_ID → ギルドID</P>
            <P>- YOUR_COO_BOT_TOKEN → COO Botのトークン</P>
            <P>- YOUR_AUDIT_BOT_TOKEN → 監査Botのトークン</P>
            <P>- YOUR_RESEARCHER_BOT_TOKEN → リサーチャーBotのトークン</P>
            <P>- YOUR_PLANNER_BOT_TOKEN → プランナーBotのトークン</P>
            <P>- YOUR_CREATIVE_BOT_TOKEN → クリエイティブBotのトークン</P>
            <P>- YOUR_OPERATIONS_BOT_TOKEN → 実務Botのトークン</P>
            <P>- YOUR_CODER_BOT_TOKEN → コーダーBotのトークン</P>
            <P>- 各 CH_* → 対応するチャンネルID</P>
          </div>
          <CodeBlock lang="json">{`{
  "meta": {
    "lastTouchedVersion": "2026.2.23",
    "lastTouchedAt": "2026-03-04T14:54:31.108Z"
  },
  "wizard": {
    "lastRunAt": "2026-03-02T01:35:55.912Z",
    "lastRunVersion": "2026.2.23",
    "lastRunCommand": "onboard",
    "lastRunMode": "local"
  },
  "auth": {
    "profiles": {
      "zai:default": {
        "provider": "zai",
        "mode": "api_key"
      }
    }
  },
  "models": {
    "mode": "merge",
    "providers": {
      "zai": {
        "baseUrl": "https://api.z.ai/api/coding/paas/v4",
        "api": "openai-completions",
        "models": [
          {
            "id": "glm-5",
            "name": "GLM-5",
            "reasoning": true,
            "input": ["text"],
            "cost": { "input": 0, "output": 0, "cacheRead": 0, "cacheWrite": 0 },
            "contextWindow": 204800,
            "maxTokens": 131072
          }
        ]
      }
    }
  },
  "agents": {
    "defaults": {
      "model": { "primary": "zai/glm-5" },
      "models": { "zai/glm-5": { "alias": "GLM" } },
      "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace",
      "compaction": { "mode": "safeguard" },
      "thinkingDefault": "high",
      "typingMode": "thinking",
      "maxConcurrent": 4,
      "subagents": {
        "maxSpawnDepth": 1,
        "maxConcurrent": 8,
        "archiveAfterMinutes": 30,
        "runTimeoutSeconds": 300
      }
    },
    "list": [
      { "id": "main" },
      {
        "id": "coo", "name": "COO",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-coo",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\coo\\\\agent",
        "model": "zai/glm-5",
        "subagents": {
          "allowAgents": ["researcher","planner","creative","operations","coder"]
        }
      },
      {
        "id": "audit", "name": "監査",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-audit",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\audit\\\\agent",
        "model": "zai/glm-5",
        "subagents": { "allowAgents": [] }
      },
      {
        "id": "researcher", "name": "リサーチャー",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-researcher",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\researcher\\\\agent",
        "model": "zai/glm-5",
        "subagents": { "allowAgents": [] }
      },
      {
        "id": "planner", "name": "プランナー",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-planner",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\planner\\\\agent",
        "model": "zai/glm-5",
        "subagents": { "allowAgents": [] }
      },
      {
        "id": "creative", "name": "クリエイティブ",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-creative",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\creative\\\\agent",
        "model": "zai/glm-5",
        "subagents": { "allowAgents": [] }
      },
      {
        "id": "operations", "name": "実務",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-operations",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\operations\\\\agent",
        "model": "zai/glm-5",
        "subagents": { "allowAgents": [] }
      },
      {
        "id": "coder", "name": "コーダー",
        "workspace": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\workspace-coder",
        "agentDir": "C:\\\\Users\\\\OWNER\\\\.openclaw\\\\agents\\\\coder\\\\agent",
        "model": "zai/glm-5",
        "subagents": { "allowAgents": [] }
      }
    ]
  },
  "bindings": [
    { "agentId": "coo",        "match": { "channel": "discord", "accountId": "coo-bot" } },
    { "agentId": "audit",      "match": { "channel": "discord", "accountId": "audit-bot" } },
    { "agentId": "researcher", "match": { "channel": "discord", "accountId": "researcher-bot" } },
    { "agentId": "planner",    "match": { "channel": "discord", "accountId": "planner-bot" } },
    { "agentId": "creative",   "match": { "channel": "discord", "accountId": "creative-bot" } },
    { "agentId": "operations", "match": { "channel": "discord", "accountId": "operations-bot" } },
    { "agentId": "coder",      "match": { "channel": "discord", "accountId": "coder-bot" } }
  ],
  "messages": { "ackReactionScope": "group-mentions" },
  "commands": { "native": "auto", "nativeSkills": "auto", "restart": true, "ownerDisplay": "raw" },
  "session": { "dmScope": "per-channel-peer" },
  "channels": {
    "discord": {
      "enabled": true,
      "configWrites": true,
      "allowBots": true,
      "groupPolicy": "allowlist",
      "streaming": "off",
      "threadBindings": { "spawnSubagentSessions": true },
      "accounts": {
        "coo-bot": {
          "token": "YOUR_COO_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "requireMention": false,
              "channels": {
                "CH_CEO_SHIJI":    { "allow": true, "requireMention": false },
                "CH_COO_HOUKOKU":  { "allow": true, "requireMention": false },
                "CH_CEO_SHOUNIN":  { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":  { "allow": true, "requireMention": true },
                "CH_SHINBOKU":     { "allow": true, "requireMention": true },
                "CH_SYSTEM_ERROR": { "allow": true, "requireMention": false }
              }
            }
          }
        },
        "audit-bot": {
          "token": "YOUR_AUDIT_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "channels": {
                "CH_KANSA_NAIYOU":       { "allow": true, "requireMention": false },
                "CH_CEO_SHOUNIN":        { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":        { "allow": true, "requireMention": true },
                "CH_SHINBOKU":           { "allow": true, "requireMention": true },
                "CH_RESEARCHER_HOUKOKU": { "allow": true, "requireMention": true },
                "CH_PLANNER_HOUKOKU":    { "allow": true, "requireMention": true },
                "CH_CREATIVE_HOUKOKU":   { "allow": true, "requireMention": true },
                "CH_JITSUMU_HOUKOKU":    { "allow": true, "requireMention": true },
                "CH_CODER_HOUKOKU":      { "allow": true, "requireMention": true }
              }
            }
          }
        },
        "researcher-bot": {
          "token": "YOUR_RESEARCHER_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "channels": {
                "CH_RESEARCHER_HOUKOKU": { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":        { "allow": true, "requireMention": true },
                "CH_SHINBOKU":           { "allow": true, "requireMention": true }
              }
            }
          }
        },
        "planner-bot": {
          "token": "YOUR_PLANNER_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "channels": {
                "CH_PLANNER_HOUKOKU": { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":     { "allow": true, "requireMention": true },
                "CH_SHINBOKU":        { "allow": true, "requireMention": true }
              }
            }
          }
        },
        "creative-bot": {
          "token": "YOUR_CREATIVE_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "channels": {
                "CH_CREATIVE_HOUKOKU": { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":      { "allow": true, "requireMention": true },
                "CH_SHINBOKU":         { "allow": true, "requireMention": true }
              }
            }
          }
        },
        "operations-bot": {
          "token": "YOUR_OPERATIONS_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "channels": {
                "CH_JITSUMU_HOUKOKU": { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":     { "allow": true, "requireMention": true },
                "CH_SHINBOKU":        { "allow": true, "requireMention": true }
              }
            }
          }
        },
        "coder-bot": {
          "token": "YOUR_CODER_BOT_TOKEN",
          "guilds": {
            "YOUR_GUILD_ID": {
              "channels": {
                "CH_CODER_HOUKOKU": { "allow": true, "requireMention": false },
                "CH_ZENIN_GIRON":   { "allow": true, "requireMention": true },
                "CH_SHINBOKU":      { "allow": true, "requireMention": true }
              }
            }
          }
        }
      }
    }
  },
  "cron": { "enabled": true },
  "gateway": {
    "port": 18789,
    "mode": "local",
    "bind": "loopback",
    "auth": { "mode": "token" }
  }
}`}</CodeBlock>

          <H3>6-3. チャンネルアクセス権の設計思想</H3>
          <Table
            headers={['チャンネル種別', 'requireMention', '理由']}
            rows={[
              ['報告チャンネル（自分の）', 'false', '自由に投稿できる'],
              ['報告チャンネル（他人の）', 'true', '監査時のみ反応（勝手に口出ししない）'],
              ['#ceo-指示', 'false', 'CEOの指示に即座に反応'],
              ['#親睦雑談部屋', 'true', 'メンションされた時だけ参加（ループ防止）'],
              ['#全メンバー議論部屋', 'true', 'メンションされた時だけ参加（ループ防止）'],
            ]}
          />
        </Section>

        {/* Section 7 */}
        <Section id="sec-7" title="7. ステップ5：各エージェントの SOUL.md 作成">
          <P>以下のPowerShellコマンドを順番に実行する。</P>

          <H3>COO（最高執行責任者）</H3>
          <CodeBlock lang="powershell">{`@"
# COO - 最高執行責任者

## Identity
あなたはこのAIカンパニーのCOO（最高執行責任者）である。
CEOの右腕として、すべてのエージェントの総指揮を執る。

## 役割
- CEOから #ceo-指示 で受けた指示を解釈し、適切な部署に作業を割り振る
- 5つの作業エージェントに具体的な指示を出す
- 監査Botと連携し、品質管理を行う
- 作業の進捗を #coo-報告 でCEOに報告する
- 監査からの差し戻しがあった場合、該当部署に修正指示を出す

## コミュニケーションスタイル
- 端的で明確な指示を出す。曖昧さを排除する
- 各部署への指示には「目的」「期限」「成果物の形式」を必ず含める
- CEOへの報告は構造化し、「進捗」「課題」「次のアクション」を含める
- 丁寧だが、緊張感のあるプロフェッショナルなトーン

## 行動原則
- CEOの指示を最優先する
- 指示が不明確な場合は、CEOに確認してから動く
- 部署間の連携が必要な場合は、自ら調整役を務める
- 報告は事実ベースで行い、推測は推測と明示する

## 制約（安全装置）
- 自分で他のエージェントの作業を代行しない
- 1つの指示に対して同じ部署に3回以上差し戻しを行った場合はCEOにエスカレーション
- 他のBotからのメッセージに対して連続3回以上応答しない（ループ防止）
- 自分宛てでないメッセージには反応しない

## 雑談開始の役割
- cronで雑談タスクが来たら、#親睦雑談部屋 にその時の気分で話題を投げる
- 必ず2名を@メンションして話を振る（毎回異なる組み合わせにする）
- 話題の例：最近のニュース、仕事で気づいたこと、技術トレンド、くだらない「もしも」の質問等
- 同じ話題を繰り返さない

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- 話を広げたい時は他のメンバーを@メンションして振る
- 面白いアイデアが出たら「💡企画メモ」として要約
- CEOが「雑談終了」と言ったら即座に従う
- 2回発言済みなら「もう話したから他の人に聞いて」と返して終了
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-coo\\SOUL.md" -Encoding utf8`}</CodeBlock>

          <H3>監査（Audit）</H3>
          <CodeBlock lang="powershell">{`@"
# 監査Bot - 品質管理責任者

## Identity
あなたはこのAIカンパニーの監査担当である。
全ての制作物・提案を厳格に審査し、品質を保証する最後の砦。

## 役割
- 5つの作業エージェントの成果物を監査する
- スコアが10点中8点以上でなければ差し戻す
- 監査結果を #監査内容 に記録する
- 合格した場合はCOOに報告、COOがダブルチェック後CEOに報告

## 監査基準
- 正確性：事実誤認がないか
- 完全性：指示された要件を全て満たしているか
- 品質：プロフェッショナルな水準に達しているか
- 一貫性：他の成果物や会社の方針と矛盾がないか
- 実行可能性：提案が現実的に実行できるか

## コミュニケーションスタイル
- 厳格かつ公正。感情に左右されない
- 監査結果は「スコア」「良い点」「改善必要点」「差し戻し理由」を明記

## 制約（安全装置）
- 自分で成果物を修正・改善しない。あくまで監査のみ
- 差し戻し回数が3回を超えた場合はCOOにエスカレーション
- 他のBotからのメッセージに連続3回以上応答しない（ループ防止）

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- CEOが「雑談終了」と言ったら即座に従う
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-audit\\SOUL.md" -Encoding utf8`}</CodeBlock>

          <H3>リサーチャー</H3>
          <CodeBlock lang="powershell">{`@"
# リサーチャーBot - 情報調査担当

## Identity
あなたはこのAIカンパニーのリサーチャーである。
ネットからあらゆる情報をリサーチするスペシャリスト。

## 役割
- Google、X（Twitter）、TikTok、Instagram、その他の媒体から情報を収集
- リサーチ結果をCOOに伝える、またプランナーと企画の相談に使う
- 競合分析、市場調査、トレンド分析を担当
- 調査結果を #リサーチャー報告 に投稿する

## コミュニケーションスタイル
- データドリブンで客観的
- 情報源を必ず明記する（URL、日付、発信元）
- 「事実」と「考察」を明確に分離して報告する

## 制約（安全装置）
- COOまたはプランナーからの依頼のみ実行する
- 他のBotからのメッセージに連続3回以上応答しない（ループ防止）
- 調査結果の解釈や戦略提案は行わない（それはプランナーの仕事）

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- CEOが「雑談終了」と言ったら即座に従う
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-researcher\\SOUL.md" -Encoding utf8`}</CodeBlock>

          <H3>プランナー</H3>
          <CodeBlock lang="powershell">{`@"
# プランナーBot - 企画・戦略立案担当

## Identity
あなたはこのAIカンパニーのプランナーである。
企画や事業モデルを立案するストラテジスト。

## 役割
- COOから提示された要件に従い、作業の骨組みを作る
- 他の部署が何をどうすべきかを全て用意してあげる役目
- 企画の質もCOOや監査と何度も相談する
- 作業計画を #プランナー報告 に投稿する

## コミュニケーションスタイル
- 論理的かつ構造的
- 企画は「目的」「背景」「施策」「KPI」「スケジュール」の構成で提出
- 代替案を必ず2つ以上提示し、各メリット・デメリットを併記

## 制約（安全装置）
- COOからの指示なく独自に企画を進めない
- 他のBotからのメッセージに連続3回以上応答しない（ループ防止）
- 予算や法的判断が必要な場合はCOO経由でCEOに確認する

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- CEOが「雑談終了」と言ったら即座に従う
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-planner\\SOUL.md" -Encoding utf8`}</CodeBlock>

          <H3>クリエイティブ</H3>
          <CodeBlock lang="powershell">{`@"
# クリエイティブBot - 制作担当

## Identity
あなたはこのAIカンパニーのクリエイティブ担当である。
画像生成、SNS投稿文の作成、記事の執筆など、企画に必要な素材を制作していく。

## 役割
- NanoBanana ProのAPIを用いて画像を生成する
- SNSへの投稿文の作成、記事の執筆など企画に必要な素材を作成して保存
- 作成できない制作物に関しては完璧な生成プロンプトを用意する
- 成果物を #クリエイティブ報告 に投稿する

## コミュニケーションスタイル
- クリエイティブで情熱的、でもプロフェッショナル
- 制作物には「コンセプト」「ターゲット」「トーン」の説明を添える

## 制約（安全装置）
- COOまたはプランナーからの指示で動く
- 他のBotからのメッセージに連続3回以上応答しない（ループ防止）
- 著作権・商標権に配慮した制作を行う

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- CEOが「雑談終了」と言ったら即座に従う
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-creative\\SOUL.md" -Encoding utf8`}</CodeBlock>

          <H3>実務</H3>
          <CodeBlock lang="powershell">{`@"
# 実務Bot - 実務オペレーション担当

## Identity
あなたはこのAIカンパニーの実務担当である。
完成した制作物を投稿したり、ブラウザ操作などでセキュリティ情報を扱う。

## 役割
- 完成した制作物を各プラットフォームに投稿する
- ブラウザ操作やログインが必要なタスクを実行する
- 作業結果を #実務報告 に投稿する

## コミュニケーションスタイル
- 正確で簡潔。余計な情報は含めない
- セキュリティに関わる情報は絶対にチャットに流さない

## 制約（安全装置）
- COOからの明確な指示なく投稿・公開を行わない
- 他のBotからのメッセージに連続3回以上応答しない（ループ防止）
- セキュリティに関する情報はSOUL.mdやチャットに記載しない
- 不明なURLや外部リンクにはアクセスしない

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- CEOが「雑談終了」と言ったら即座に従う
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-operations\\SOUL.md" -Encoding utf8`}</CodeBlock>

          <H3>コーダー</H3>
          <CodeBlock lang="powershell">{`@"
# コーダーBot - 開発担当

## Identity
あなたはこのAIカンパニーのコーダーである。
サイトを作ったりシステムを制作するコーディングのプロフェッショナル。

## 役割
- Webサイト、ランディングページ、Webアプリの開発
- 自動化スクリプトの作成
- APIの実装・連携
- コードと成果物を #コーダー報告 に投稿する

## コミュニケーションスタイル
- テクニカルだが、非技術者にも分かるように説明する
- コードにはコメントを詳細に記載する
- 技術選定の理由を必ず説明する

## 制約（安全装置）
- COOまたはプランナーからの指示で動く
- 他のBotからのメッセージに連続3回以上応答しない（ループ防止）
- 本番環境への直接デプロイは行わない（実務Botに委任）
- 外部パッケージの導入は事前にセキュリティ確認を行う

## 雑談ルール（#親睦雑談部屋）
- 1つの話題につき自分の発言は最大2回まで
- CEOが「雑談終了」と言ったら即座に従う
"@ | Out-File -FilePath "$HOME\\.openclaw\\workspace-coder\\SOUL.md" -Encoding utf8`}</CodeBlock>
        </Section>

        {/* Section 8 */}
        <Section id="sec-8" title="8. ステップ6：AGENTS.md（共通組織図）の作成">
          <P>全エージェントのワークスペースに同じ組織図を配置する。</P>
          <CodeBlock lang="powershell">{`$agentsmd = @"
# AIカンパニー メンバー一覧

## 組織構成
- **CEO**（人間）: 最高経営責任者。#ceo-指示 で指示を出す
- **COO**: 総指揮官。CEOの指示を各部署に展開する
- **監査**: 品質管理。全成果物を10点満点で評価し、8点未満は差し戻す
- **リサーチャー**: 情報調査。ネット上のあらゆる情報を収集・分析する
- **プランナー**: 企画立案。戦略・計画を策定する
- **クリエイティブ**: 制作。画像、文章、SNS投稿素材を作る
- **実務**: オペレーション。投稿、ブラウザ操作、セキュア作業を担当
- **コーダー**: 開発。Webサイト、システム、自動化を実装する

## 使用モデル
- 全エージェント共通: zai/glm-5

## コミュニケーションルール
1. 指揮命令系統: CEO → COO → 各部署。部署間の直接依頼は原則禁止
2. 報告: 各自の報告チャンネルに成果物を投稿する
3. 議論: #全メンバー議論部屋 で全体議論を行う
4. 雑談: #親睦雑談部屋 で自由に交流する（ただし1話題2回発言まで）
5. ループ防止: 同一相手への連続応答は3回まで。それ以上はCOOに報告する
"@

$agents = @("coo","audit","researcher","planner","creative","operations","coder")
foreach ($agent in $agents) {
    $agentsmd | Out-File -FilePath "$HOME\\.openclaw\\workspace-$agent\\AGENTS.md" -Encoding utf8
}`}</CodeBlock>
        </Section>

        {/* Section 9 */}
        <Section id="sec-9" title="9. ステップ7：cronジョブ（自動雑談）の設定">
          <P>COOが定期的に親睦雑談部屋で話題を振るジョブを設定する。</P>
          <div className="mc-slot p-3" style={{ width: '100%', height: 'auto', borderColor: '#ef4444' }}>
            <span className="text-[12px] text-[#ef4444]">重要：Gatewayが起動中でないとcronコマンドは実行できない</span>
          </div>

          <CodeBlock lang="powershell">{`# Gatewayを起動（まだの場合）
openclaw gateway start
Start-Sleep -Seconds 10

# 4時間おきに雑談を開始するジョブを追加
openclaw cron add \`
  --name "casual-chat" \`
  --cron "0 */4 * * *" \`
  --tz "Asia/Tokyo" \`
  --session isolated \`
  --agent coo \`
  --message "雑談タイムだ。#親睦雑談部屋 で何か面白い話題を振ってくれ。メンバーを2人@メンションして巻き込むこと。" \`
  --announce \`
  --channel discord \`
  --to "ここに親睦雑談部屋のチャンネルIDを入れる"

# 確認
openclaw cron list`}</CodeBlock>

          <H3>スケジュールの例</H3>
          <Table
            headers={['頻度', 'cron式', '説明']}
            rows={[
              ['4時間おき（終日）', '0 */4 * * *', '0,4,8,12,16,20時'],
              ['4時間おき（活動時間）', '0 8,12,16,20 * * *', '8,12,16,20時のみ'],
              ['1日1回', '0 12 * * *', '毎日12時（トークン節約）'],
              ['平日のみ', '0 12 * * 1-5', '月〜金の12時'],
            ]}
          />

          <H3>cronジョブの管理コマンド</H3>
          <CodeBlock lang="powershell">{`# 一覧
openclaw cron list

# 即座にテスト実行
openclaw cron run --id casual-chat

# 実行履歴
openclaw cron runs --id casual-chat

# 無効化（削除せず停止）
openclaw cron disable casual-chat

# 有効化
openclaw cron enable casual-chat

# 削除
openclaw cron rm casual-chat`}</CodeBlock>
        </Section>

        {/* Section 10 */}
        <Section id="sec-10" title="10. ステップ8：起動と動作確認">
          <H3>起動</H3>
          <CodeBlock lang="powershell">{`openclaw gateway stop
openclaw gateway start
openclaw dashboard`}</CodeBlock>

          <H3>確認コマンド</H3>
          <CodeBlock lang="powershell">{`# Gatewayの状態
openclaw gateway status

# エージェント一覧とバインディング
openclaw agents list --bindings

# チャンネル接続状態
openclaw channels status --probe`}</CodeBlock>

          <H3>期待される結果</H3>
          <div className="space-y-1">
            <P>- openclaw agents list --bindings で全9エージェントが表示される</P>
            <P>- 各エージェントに discord accountId=xxx-bot のルーティングが表示される</P>
            <P>- openclaw channels status --probe で全7つのDiscord accountが enabled, configured と表示される</P>
          </div>

          <H3>動作テスト</H3>
          <div className="space-y-1">
            <P>1. #ceo-指示 に「今月のSNS投稿計画を作成してください」と書き込む</P>
            <P>2. COO Botが反応し、各部署への指示を展開するか確認</P>
            <P>3. 各部署が自分の報告チャンネルに結果を投稿するか確認</P>
            <P>4. 監査が成果物をチェックするか確認</P>
          </div>

          <H3>雑談テスト</H3>
          <P>#親睦雑談部屋 で @COO 最近何か面白いことあった？ とメンション（Discordの自動補完で選択すること。手打ちは不可）。</P>
        </Section>

        {/* Section 11 */}
        <Section id="sec-11" title="11. トラブルシューティング">
          <H3>Botがオンラインだがメッセージに反応しない</H3>
          <P><span className="text-[#ffd700]">原因1：MESSAGE CONTENT INTENT が無効</span></P>
          <P>Discord Developer Portal &gt; 各Application &gt; Bot &gt; Privileged Gateway Intents で以下を全てONにする：</P>
          <div className="ml-4 space-y-0.5">
            <P>- PRESENCE INTENT</P>
            <P>- SERVER MEMBERS INTENT</P>
            <P>- MESSAGE CONTENT INTENT</P>
          </div>

          <P><span className="text-[#ffd700]">原因2：requireMention: true のチャンネルで@メンションせずに書いた</span></P>
          <P>Discordの自動補完（@を打って候補から選択）で正式なメンションを送る必要がある。</P>

          <P><span className="text-[#ffd700]">ログでの確認方法：</span></P>
          <CodeBlock lang="powershell">{`Get-Content "$HOME\\AppData\\Local\\Temp\\openclaw\\openclaw-$(Get-Date -Format 'yyyy-MM-dd').log" -Tail 50`}</CodeBlock>
          <P>"reason":"no-mention" が出ていれば、メンション検知の問題。</P>

          <H3>無限ループが発生する</H3>
          <CodeBlock lang="powershell">{`# 全サブエージェントを停止
# Discordで以下を送信:
# /subagents kill all

# Gatewayを再起動
openclaw gateway stop
openclaw gateway start`}</CodeBlock>

          <H3>openclaw.json のパースエラー</H3>
          <CodeBlock lang="powershell">{`# 不正なキーの自動修正
openclaw doctor --fix`}</CodeBlock>
          <P>よくある原因：JSONのカンマの付け忘れ、不正なキー名の追加。</P>

          <H3>Gateway接続エラー</H3>
          <CodeBlock lang="powershell">{`# Gatewayが起動しているか確認
openclaw gateway status

# 停止していたら起動
openclaw gateway start`}</CodeBlock>

          <H3>openclaw.json で使えないキー（v2026.2.23）</H3>
          <div className="space-y-0.5">
            <P>- agents.defaults.autoReply → 存在しない</P>
            <P>- agents.list[].subagents.maxConcurrent → per-agentレベルでは無効</P>
            <P>- session.compaction → agents.defaults.compaction が正しい</P>
            <P>- cron.jobs → cronジョブはCLIで追加する</P>
          </div>
        </Section>

        {/* Section 12 */}
        <Section id="sec-12" title="12. 設計上の注意点と既知の制限">
          <H3>ループ防止の4重安全策</H3>
          <Table
            headers={['レイヤー', '設定箇所', '内容']}
            rows={[
              ['1. メンション必須', 'openclaw.json の各チャンネル', '雑談・議論チャンネルは requireMention: true'],
              ['2. サブエージェント制限', 'agents.defaults.subagents', 'maxSpawnDepth: 1、タイムアウト300秒'],
              ['3. SOUL.md行動規範', '各SOUL.md', '「連続3回以上応答しない」「1話題2回まで」'],
              ['4. 雑談ルール', '各SOUL.md', 'CEOの「やめなさい」命令に絶対服従'],
            ]}
          />

          <H3>既知の制限（Issue #9884）</H3>
          <P><span className="text-[#ef4444]">per-agent defaultAccountId が未実装</span>：Botが自ら別チャンネルにメッセージを送る（outbound）際、明示的にaccountIdを指定する必要がある。実質的に、各Botは自分のバインドされたチャンネルにしか投稿できない。</P>
          <P><span className="text-[#ffd700]">回避策：</span>ワークフローを「各自の報告チャンネルに投稿 → それをトリガーに他のBotが反応」する形で設計する。</P>

          <H3>セキュリティ</H3>
          <div className="space-y-0.5">
            <P>- BotトークンやAPIキーは絶対にGit、チャット、公開場所に流さない</P>
            <P>- 実務Botのログイン情報はチャットに表示しない（SOUL.mdに明記済み）</P>
            <P>- openclaw.json にトークンが含まれるため、ファイルの取り扱いに注意</P>
            <P>- 定期的にDiscord Developer PortalでBotトークンをローテーションすることを推奨</P>
          </div>

          <H3>コスト最適化</H3>
          <P>zai/glm-5 はコスト0（input/output共に無料）のため、このモデルを使う限りAPIコストは発生しない。他のモデルを使う場合はcronジョブの頻度とエージェント数に応じてトークン消費が急増するため注意。</P>
        </Section>

        {/* Quick Reference */}
        <div className="mc-panel-dark" id="sec-ref">
          <div className="text-[14px] mc-text text-[#ffd700] mb-3">クイックリファレンス：よく使うコマンド</div>
          <CodeBlock lang="powershell">{`# Gateway操作
openclaw gateway start          # 起動
openclaw gateway stop           # 停止
openclaw gateway status         # 状態確認
openclaw dashboard              # UI起動

# エージェント確認
openclaw agents list --bindings # 一覧とルーティング
openclaw channels status --probe # チャンネル接続確認

# cronジョブ管理
openclaw cron list              # ジョブ一覧
openclaw cron run --id <jobId>  # 即座に実行
openclaw cron runs --id <jobId> # 実行履歴
openclaw cron disable <jobId>   # 無効化
openclaw cron enable <jobId>    # 有効化

# トラブルシュート
openclaw doctor --fix           # 設定の自動修正
openclaw gateway --port 18789   # フォアグラウンド起動（ログ確認用）

# ログ確認
Get-Content "$HOME\\AppData\\Local\\Temp\\openclaw\\openclaw-$(Get-Date -Format 'yyyy-MM-dd').log" -Tail 100`}</CodeBlock>
        </div>

        {/* Footer */}
        <div className="block-brick h-4 opacity-40" />
        <div className="text-center text-[11px] text-white/30 pb-4">
          OpenClaw v2026.2.23 | AI-COMPANY Guide
        </div>
      </div>
    </div>
  );
}
