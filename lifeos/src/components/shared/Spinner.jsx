export default function Spinner({ size = 'medium' }) {
  const dimensions = size === 'small' ? 'w-4 h-4' : size === 'large' ? 'w-10 h-10' : 'w-6 h-6';
  return (
    <div className={`${dimensions} border-2 border-gray-200 border-t-indigo-600 rounded-full animate-spin`} />
  );
}
