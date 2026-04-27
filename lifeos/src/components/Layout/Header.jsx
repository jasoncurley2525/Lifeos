export default function Header() {
  const city = 'Tampa, FL';
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shadow-sm">
      <div>
        <span className="text-xl font-medium text-gray-900 tracking-tight">LifeOS</span>
        <p className="text-xs text-gray-400 mt-0.5">AI-powered everyday optimizer</p>
      </div>
      <div className="text-right">
        <p className="text-sm font-medium text-gray-700">{city}</p>
        <p className="text-xs text-gray-400">{today}</p>
      </div>
    </header>
  );
}
