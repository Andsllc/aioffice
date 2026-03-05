interface Props {
  channelName?: string;
  isConnected?: boolean;
}

export default function DiscordPanel({ channelName = '#general', isConnected = true }: Props) {
  return (
    <div className="mc-panel-dark">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[13px] mc-text text-[#5865F2]">Discord連携</span>
        <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`} />
      </div>
      <div className="flex items-center gap-1.5">
        <span className="text-[16px]">📡</span>
        <span className="text-[12px] text-white/70">{channelName}</span>
      </div>
      <div className="text-[10px] text-white/30 mt-1">最新メッセージ: 3分前</div>
    </div>
  );
}
