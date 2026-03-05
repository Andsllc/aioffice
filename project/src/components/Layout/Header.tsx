import { Link } from 'react-router-dom';
import { Building2, Wifi, WifiOff } from 'lucide-react';
import { useCompanyStore } from '../../stores/companyStore';

export default function Header() {
  const connectionStatus = useCompanyStore((s) => s.connectionStatus);

  return (
    <header className="mc-panel-dark flex items-center justify-between px-4 py-2" style={{ borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
      <Link to="/" className="flex items-center gap-2 no-underline" style={{ textDecoration: 'none' }}>
        <Building2 size={18} className="text-[#ffd700]" />
        <span className="text-[18px] mc-text text-[#ffd700]">AI-COMPANY</span>
      </Link>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          {connectionStatus === 'connected' ? (
            <>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <Wifi size={12} className="text-green-400" />
              <span className="text-[12px] text-green-400">LIVE</span>
            </>
          ) : (
            <>
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <WifiOff size={12} className="text-red-400" />
              <span className="text-[12px] text-red-400">OFFLINE</span>
            </>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-[#5865F2]" />
          <span className="text-[12px] text-[#5865F2]">Discord</span>
        </div>
      </div>
    </header>
  );
}
