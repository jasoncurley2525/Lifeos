export default function Card({ title, children, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-200 shadow-sm p-5 ${className}`}>
      {title && <h3 className="text-base font-semibold text-gray-800 mb-3">{title}</h3>}
      {children}
    </div>
  );
}
