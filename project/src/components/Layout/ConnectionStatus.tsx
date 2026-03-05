import { Wifi, WifiOff } from 'lucide-react';
import { useCompanyStore } from '../../stores/companyStore';

export default function ConnectionStatus() {
  const status = useCompanyStore((s) => s.connectionStatus);

  return (
    <div className="flex items-center gap-1">
      {status === 'connected' ? (
        <Wifi size={10} className="text-green-400" />
      ) : (
        <WifiOff size={10} className="text-red-400" />
      )}
      <span className={`text-[10px] ${status === 'connected' ? 'text-green-400' : 'text-red-400'}`}>
        {status === 'connected' ? 'CONNECTED' : 'OFFLINE'}
      </span>
    </div>
  );
}
