import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Dining() {
  const [diningCity, setDiningCity] = useStorage('diningCity', '');
  const [diningCuisine, setDiningCuisine] = useState('');
  const [diningBudget, setDiningBudget] = useState('$$');
  const [diningResult, setDiningResult] = useStorage('diningResult', '');
  const [diningLoading, setDiningLoading] = useState(false);

  const fetchDining = async () => {
    if (!diningCity.trim()) return;
    setDiningLoading(true);
    setDiningResult('');
    const r = await callClaude(`You are a local dining expert. Recommend 4 great restaurants in ${diningCity} ${diningCuisine ? `for ${diningCuisine}` : ''} at ${diningBudget} price range. For each: name, cuisine, must-order dish, insider money/time saving tip, cost per person. Be specific and honest.`);
    setDiningResult(r);
    setDiningLoading(false);
  };

  return (
    <div>
      <p className="text-sm text-gray-500 mb-3">Best places to eat anywhere in the world</p>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <div>
          <label className={lbl}>City</label>
          <input className={inp} value={diningCity} onChange={e => setDiningCity(e.target.value)} placeholder="Tampa, Nashville, NYC..." />
        </div>
        <div>
          <label className={lbl}>Cuisine (optional)</label>
          <input className={inp} value={diningCuisine} onChange={e => setDiningCuisine(e.target.value)} placeholder="Italian, Sushi, BBQ..." />
        </div>
      </div>
      <div className="mb-3">
        <label className={lbl}>Price range</label>
        <div className="flex gap-2">
          {['$', '$$', '$$$', '$$$$'].map(p => (
            <button
              key={p}
              onClick={() => setDiningBudget(p)}
              className={`${btn} ${diningBudget === p ? 'border-gray-900 font-semibold' : 'border-gray-200 font-normal'}`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <button className={`${btn} w-full`} onClick={fetchDining}>Find restaurants</button>
      {diningLoading && <Spinner />}
      {diningResult && <AIBox text={diningResult} />}
    </div>
  );
}
