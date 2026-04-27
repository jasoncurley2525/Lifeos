import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, Row, Lbl, Inp, Btn, AskBox } from '../shared/UI';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Grocery() {
  const [groceryCity, setGroceryCity] = useStorage('groceryCity', 'Tampa, FL');
  const [groceryResult, setGroceryResult] = useStorage('groceryResult', '');
  const [groceryLoading, setGroceryLoading] = useState(false);
  const [mealInput, setMealInput] = useState('');
  const [mealResult, setMealResult] = useStorage('mealResult', '');
  const [mealLoading, setMealLoading] = useState(false);

  const findDeals = async () => {
    setGroceryLoading(true);
    setGroceryResult('');
    const r = await callClaude(
      `You are a grocery savings expert. List 6 realistic grocery deals likely available this week at stores in ${groceryCity}. Format each: STORE | ITEM | SALE PRICE | ORIG PRICE | SAVINGS. Then add 2 money saving tips for this area.`
    );
    setGroceryResult(r);
    setGroceryLoading(false);
  };

  const planMeals = async () => {
    setMealLoading(true);
    setMealResult('');
    const r = await callClaude(
      `Budget meal planner. Based on: "${mealInput}", suggest 3 dinner ideas with name, cost per serving, prep time, ingredients, and one money saving tip each.`
    );
    setMealResult(r);
    setMealLoading(false);
  };

  return (
    <div>
      <Section title="Weekly deals near you">
        <Row>
          <div style={{ flex: 1 }}>
            <Lbl>Your city</Lbl>
            <Inp value={groceryCity} onChange={e => setGroceryCity(e.target.value)} />
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <Btn onClick={findDeals}>Find deals ↗</Btn>
          </div>
        </Row>
        {groceryLoading && <Spinner />}
        {groceryResult && <AIBox text={groceryResult} />}
      </Section>

      <Section title="Dinner ideas">
        <Lbl>Ingredients you have or cravings</Lbl>
        <AskBox
          value={mealInput}
          onChange={setMealInput}
          placeholder="chicken, rice, under $10, quick meals..."
          loading={mealLoading}
          result={mealResult}
          onAsk={planMeals}
        />
      </Section>
    </div>
  );
}
