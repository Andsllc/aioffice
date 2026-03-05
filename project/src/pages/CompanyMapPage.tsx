import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, BookOpen } from 'lucide-react';
import { useCompanyStore } from '../stores/companyStore';
import DepartmentRoom from '../components/World/DepartmentRoom';
import ProjectRoom from '../components/World/ProjectRoom';
import InstructionPanel from '../components/Dashboard/InstructionPanel';
import KPIPanel from '../components/Dashboard/KPIPanel';
import ActivityFeed from '../components/Dashboard/ActivityFeed';
import DiscordPanel from '../components/Dashboard/DiscordPanel';
import GrassPath from '../components/World/GrassPath';

export default function CompanyMapPage() {
  const { departments, projects, agentStatus } = useCompanyStore();
  const navigate = useNavigate();
  const [, setShowNewProject] = useState(false);

  const getDeptAgents = (deptId: string) => agentStatus.filter(a => a.department_id === deptId);
  const getProjectAgents = (projId: string) => agentStatus.filter(a => a.project_id === projId);

  return (
    <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
      <main className="flex-1 overflow-y-auto scrollbar-thin bg-night-sky p-4">
        <div className="relative z-10 space-y-3">
          <div>
            <div className="text-[14px] mc-text text-white/60 mb-2">部署エリア</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {departments.map((dept) => (
                <DepartmentRoom key={dept.id} department={dept} agents={getDeptAgents(dept.id)} />
              ))}
            </div>
          </div>

          <GrassPath />

          <div>
            <div className="text-[14px] mc-text text-white/60 mb-2">プロジェクトエリア</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {projects.map((proj) => (
                <ProjectRoom key={proj.id} project={proj} agents={getProjectAgents(proj.id)} />
              ))}
              <button
                onClick={() => setShowNewProject(true)}
                className="mc-slot flex-col gap-2"
                style={{ width: '100%', height: 'auto', minHeight: '120px', border: '3px dashed #555' }}
              >
                <Plus size={20} className="text-white/30" />
                <span className="text-[13px] text-white/30">新規PJ</span>
              </button>
            </div>
          </div>

          <GrassPath />

          <div>
            <div className="text-[14px] mc-text text-white/60 mb-2">ガイド</div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              <button
                onClick={() => navigate('/guide/openclaw')}
                className="mc-slot flex-col gap-2"
                style={{ width: '100%', height: 'auto', minHeight: '120px', backgroundColor: '#2a1a3e' }}
              >
                <BookOpen size={24} className="text-[#ffd700]" />
                <span className="text-[13px] text-[#ffd700] mc-text">OpenClaw</span>
                <span className="text-[10px] text-white/50">構築ガイド</span>
              </button>
            </div>
          </div>

          <GrassPath />

          <div className="h-48">
            <ActivityFeed />
          </div>
        </div>
      </main>

      <aside className="w-full lg:w-80 xl:w-96 shrink-0 overflow-y-auto scrollbar-thin p-4 space-y-3" style={{ borderLeft: '3px solid #555', backgroundColor: 'rgba(0,0,0,0.6)' }}>
        <InstructionPanel />
        <KPIPanel />
        <DiscordPanel />
      </aside>
    </div>
  );
}
