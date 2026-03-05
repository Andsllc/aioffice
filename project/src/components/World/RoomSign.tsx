interface Props {
  emoji: string;
  name: string;
  color: string;
}

export default function RoomSign({ emoji, name, color }: Props) {
  return (
    <div className="block-wood px-3 py-1.5 inline-flex items-center gap-2" style={{
      borderBottom: '3px solid #5a4020',
      boxShadow: '2px 2px 0 rgba(0,0,0,0.4)',
    }}>
      <span className="text-[18px]">{emoji}</span>
      <span className="text-[13px] mc-text" style={{ color }}>{name}</span>
    </div>
  );
}
