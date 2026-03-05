import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useCompanyData } from './hooks/useCompanyData';
import Header from './components/Layout/Header';
import CompanyMapPage from './pages/CompanyMapPage';
import PresidentRoomPage from './pages/PresidentRoomPage';
import GeneralAffairsPage from './pages/GeneralAffairsPage';
import PlanningPage from './pages/PlanningPage';
import AuditPage from './pages/AuditPage';
import ApoCommandPage from './pages/ApoCommandPage';
import TikTokProjectPage from './pages/TikTokProjectPage';
import NoteProjectPage from './pages/NoteProjectPage';
import OpenClawGuidePage from './pages/OpenClawGuidePage';

function AppContent() {
  useCompanyData();

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Header />
      <Routes>
        <Route path="/" element={<CompanyMapPage />} />
        <Route path="/dept/president" element={<PresidentRoomPage />} />
        <Route path="/dept/general-affairs" element={<GeneralAffairsPage />} />
        <Route path="/dept/planning" element={<PlanningPage />} />
        <Route path="/dept/audit" element={<AuditPage />} />
        <Route path="/project/apo-command" element={<ApoCommandPage />} />
        <Route path="/project/tiktok" element={<TikTokProjectPage />} />
        <Route path="/project/note" element={<NoteProjectPage />} />
        <Route path="/guide/openclaw" element={<OpenClawGuidePage />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
