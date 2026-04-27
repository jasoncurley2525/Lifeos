import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import Spinner from './Spinner';

export default function AIBox({ onSubmit, placeholder = 'Ask AI anything...' }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setResult('');
    try {
      const text = await onSubmit(input);
      setResult(text);
    } catch (err) {
      setResult('Error: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <Sparkles size={16} className="text-indigo-600" />
        <span className="text-sm font-semibold text-indigo-700">AI Assistant</span>
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          className="flex-1 text-sm border border-indigo-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white text-sm px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {loading ? <Spinner size="small" /> : 'Ask'}
        </button>
      </form>
      {result && (
        <p className="mt-3 text-sm text-gray-700 bg-white rounded-lg p-3 border border-indigo-100">
          {result}
        </p>
      )}
    </div>
  );
}
