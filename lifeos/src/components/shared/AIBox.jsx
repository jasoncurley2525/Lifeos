export default function AIBox({ text }) {
  if (!text) return null;
  return (
    <div className="bg-white border border-gray-200 rounded-xl px-4 py-3 mt-3 text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
      {text}
    </div>
  );
}
