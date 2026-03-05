export default function GrassPath({ horizontal = true }: { horizontal?: boolean }) {
  return (
    <div
      className={`block-grass ${horizontal ? 'h-3 w-full' : 'w-3 h-full'}`}
      style={{ opacity: 0.8 }}
    />
  );
}
