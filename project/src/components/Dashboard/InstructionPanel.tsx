import { useState } from 'react';
import { Send } from 'lucide-react';
import { useCompanyStore } from '../../stores/companyStore';
import type { Instruction } from '../../types';

export default function InstructionPanel() {
  const { departments, projects, instructions, addInstruction } = useCompanyStore();
  const [targetType, setTargetType] = useState<'department' | 'project'>('department');
  const [targetId, setTargetId] = useState('');
  const [content, setContent] = useState('');

  const targets = targetType === 'department' ? departments : projects;

  const handleSend = () => {
    if (!targetId || !content.trim()) return;
    const instruction: Instruction = {
      id: crypto.randomUUID(),
      target_type: targetType,
      target_id: targetId,
      content: content.trim(),
      status: 'pending',
      created_at: new Date().toISOString(),
    };
    addInstruction(instruction);
    setContent('');
  };

  return (
    <div className="mc-panel-dark space-y-3">
      <div className="text-[14px] mc-text text-[#ffd700]">社長からの指示</div>

      <div className="flex gap-2">
        <select
          className="mc-input text-[13px] flex-1"
          value={targetType}
          onChange={(e) => { setTargetType(e.target.value as 'department' | 'project'); setTargetId(''); }}
        >
          <option value="department">部署</option>
          <option value="project">プロジェクト</option>
        </select>
        <select
          className="mc-input text-[13px] flex-1"
          value={targetId}
          onChange={(e) => setTargetId(e.target.value)}
        >
          <option value="">選択...</option>
          {targets.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      <textarea
        className="mc-input text-[13px] resize-none"
        rows={3}
        placeholder="指示内容を入力..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleSend}
        className="mc-btn mc-btn-gold w-full flex items-center justify-center gap-2 text-[13px]"
      >
        <Send size={10} />
        送信
      </button>

      {instructions.length > 0 && (
        <div className="space-y-1 mt-3">
          <div className="text-[13px] text-white/50">指示状況</div>
          {instructions.slice(0, 5).map((inst) => (
            <div key={inst.id} className="mc-slot p-2 text-[12px] text-white/70 flex justify-between" style={{ width: '100%', height: 'auto' }}>
              <span className="truncate flex-1">{inst.content}</span>
              <span className={inst.status === 'completed' ? 'text-green-400' : 'text-yellow-400'}>
                {inst.status === 'pending' ? '待機' : inst.status === 'acknowledged' ? '確認済' : '完了'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
