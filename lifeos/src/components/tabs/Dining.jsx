import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, Lbl, Inp, Btn, SegBtn } from '../shared/UI';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Dining() {
  const [diningCity, setDiningCity] = useStorage('diningCity', '');
  const [diningCuisine, setDiningCuisine] = useState('');
  const [diningBudget, setDiningBudget] = useState('$$');
  const [diningResult, setDiningResult] = useStorage('diningResult', '');
  const [diningLoading, setDiningLoading] = useState(false);

  const findRestaurants = async () => {
    setDiningLoading(true);
    setDiningResult('');
    const r = await callClaude(
      `Local dining expert. Recommend 4 great restaurants in ${diningCity} ${diningCuisine ? `for ${diningCuisine}` : ''} at ${diningBudget} price range. For each: name, cuisine, must-order dish, insider tip to save money or time, cost per person. Be specific and honest.`
    );
    setDiningResult(r);
    setDiningLoading(false);
  };

  return (
    <div>
      <Section title="Find great restaurants anywhere">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          <div>
            <Lbl>City</Lbl>
            <Inp value={diningCity} onChange={e => setDiningCity(e.target.value)} placeholder="Tampa, Nashville, NYC..." />
          </div>
          <div>
            <Lbl>Cuisine (optional)</Lbl>
            <Inp value={diningCuisine} onChange={e => setDiningCuisine(e.target.value)} placeholder="Italian, Sushi, BBQ..." />
          </div>
        </div>
        <div style={{ marginBottom: 12 }}>
          <Lbl>Price range</Lbl>
          <SegBtn options={['$', '$$', '$$$', '$$$$']} value={diningBudget} onChange={setDiningBudget} />
        </div>
        <Btn full onClick={findRestaurants}>Find restaurants ↗</Btn>
        {diningLoading && <Spinner />}
        {diningResult && <AIBox text={diningResult} />}
      </Section>
    </div>
  );
}
