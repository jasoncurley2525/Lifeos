import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { callClaude } from '../../utils/callClaude';
import Spinner from './Spinner';

export default function AIBox({ placeholder = 'Ask AI anything...', systemContext = '' }) {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setError('');
    setResponse('');
    try {
      const fullPrompt = systemContext ? `${systemContext}\n\n${prompt}` : prompt;
      const text = await callClaude(fullPrompt);
      setResponse(text);
    } catch {
      setError('Failed to get a response. Check your API key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-indigo-100 shadow-sm p-4">
      <div className="flex items-center gap-2 mb-3 text-indigo-600 font-semibold text-sm">
        <Sparkles size={16} />
        AI Assistant
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={placeholder}
          className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 transition-colors"
        >
          {loading ? <Spinner size="sm" /> : 'Ask'}
        </button>
      </form>
      {error && <p className="mt-3 text-red-500 text-sm">{error}</p>}
      {response && (
        <div className="mt-3 bg-indigo-50 rounded-lg p-3 text-sm text-gray-700 whitespace-pre-wrap">
          {response}
        </div>
      )}
    </div>
  );
}
