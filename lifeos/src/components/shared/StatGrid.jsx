export default function StatGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map(({ label, value, unit, color = 'indigo' }) => (
        <div
          key={label}
          className={`bg-white rounded-xl border border-gray-100 shadow-sm p-4 text-center`}
        >
          <p className={`text-2xl font-bold text-${color}-600`}>
            {value}
            {unit && <span className="text-sm font-normal text-gray-400 ml-1">{unit}</span>}
          </p>
          <p className="text-xs text-gray-500 mt-1">{label}</p>
        </div>
      ))}
    </div>
  );
}
