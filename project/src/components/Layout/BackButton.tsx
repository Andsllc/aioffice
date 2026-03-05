import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

interface Props {
  label?: string;
}

export default function BackButton({ label = '会社に戻る' }: Props) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/')}
      className="mc-btn mc-btn-primary flex items-center gap-2 text-[13px]"
    >
      <ArrowLeft size={12} />
      {label}
    </button>
  );
}
