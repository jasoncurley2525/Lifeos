import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Grocery() {
  const [groceryCity, setGroceryCity] = useStorage('groceryCity', 'Tampa, FL');
  const [groceryResult, setGroceryResult] = useStorage('groceryResult', '');
  const [groceryLoading, setGroceryLoading] = useState(false);
  const [mealInput, setMealInput] = useState('');
  const [mealResult, setMealResult] = useStorage('mealResult', '');
  const [mealLoading, setMealLoading] = useState(false);

  const fetchGrocery = async () => {
    setGroceryLoading(true);
    setGroceryResult('');
    const r = await callClaude(`You are a grocery savings expert. List 6 realistic grocery deals likely available this week at stores in ${groceryCity} (Publix, Walmart, Aldi, Costco, Trader Joes). Format each deal on its own line: STORE | ITEM | SALE PRICE | ORIG PRICE | SAVINGS. Then add 2 money saving tips for grocery shopping in that area.`);
    setGroceryResult(r);
    setGroceryLoading(false);
  };

  const fetchMeal = async () => {
    if (!mealInput.trim()) return;
    setMealLoading(true);
    setMealResult('');
    const r = await callClaude(`You are a budget meal planner. Based on: "${mealInput}", suggest 3 dinner ideas with: meal name, cost per serving, prep time, key ingredients, and one money saving tip each.`);
    setMealResult(r);
    setMealLoading(false);
  };

  return (
    <div>
      <p className="text-sm text-gray-500 mb-3">Find weekly deals and dinner ideas near you</p>
      <div className="flex gap-2 mb-2">
        <div className="flex-1">
          <label className={lbl}>Your city</label>
          <input className={inp} value={groceryCity} onChange={e => setGroceryCity(e.target.value)} />
        </div>
        <div className="flex items-end">
          <button className={btn} onClick={fetchGrocery}>Find deals</button>
        </div>
      </div>
      {groceryLoading && <Spinner />}
      {groceryResult && <AIBox text={groceryResult} />}

      <div className="mt-5 border-t border-gray-200 pt-4">
        <p className="text-sm font-medium mb-2">Dinner ideas</p>
        <label className={lbl}>Ingredients you have or cravings</label>
        <div className="flex gap-2">
          <input
            className={`${inp} flex-1`}
            value={mealInput}
            onChange={e => setMealInput(e.target.value)}
            placeholder="chicken, rice, under $10..."
            onKeyDown={e => e.key === 'Enter' && fetchMeal()}
          />
          <button className={btn} onClick={fetchMeal}>Get ideas</button>
        </div>
        {mealLoading && <Spinner />}
        {mealResult && <AIBox text={mealResult} />}
      </div>
    </div>
  );
}
