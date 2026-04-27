export default function ProgressBar({ value, max = 100, label, color = 'indigo' }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const colors = {
    indigo: 'bg-indigo-500',
    green:  'bg-green-500',
    amber:  'bg-amber-500',
    red:    'bg-red-500',
  };

  return (
    <div>
      {label && (
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{label}</span>
          <span>{pct}%</span>
        </div>
      )}
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className={`${colors[color] ?? colors.indigo} h-2 rounded-full transition-all`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
