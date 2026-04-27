export default function Header() {
  const city = 'San Francisco';
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-indigo-600 tracking-tight">LifeOS</span>
        <span className="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-medium">
          beta
        </span>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-700">{city}</p>
        <p className="text-xs text-gray-400">{today}</p>
      </div>
    </header>
  );
}
