import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, Lbl, Inp, Btn, SegBtn, AskBox } from '../shared/UI';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Travel() {
  const [travelDest,   setTravelDest]   = useState('');
  const [travelDates,  setTravelDates]  = useState('');
  const [travelBudget, setTravelBudget] = useState('');
  const [travelStyle,  setTravelStyle]  = useState('Budget');
  const [travelResult, setTravelResult] = useStorage('travelResult', '');
  const [travelLoading, setTravelLoading] = useState(false);
  const [packingDest,   setPackingDest]   = useState('');
  const [packingResult, setPackingResult] = useStorage('packingResult', '');
  const [packingLoading, setPackingLoading] = useState(false);

  const planTrip = async () => {
    setTravelLoading(true);
    setTravelResult('');
    const r = await callClaude(
      `Travel expert focused on saving money. Plan a trip to ${travelDest} ${travelDates ? `around ${travelDates}` : ''} with ${travelBudget ? `$${travelBudget} budget` : 'flexible budget'} and ${travelStyle} travel style. Include: flight booking tips and estimated cost, top 3 hotel picks with price range, top 5 activities (mix free and paid), best local food spots, 3 destination-specific money saving hacks.`
    );
    setTravelResult(r);
    setTravelLoading(false);
  };

  const getPacking = async () => {
    setPackingLoading(true);
    setPackingResult('');
    const r = await callClaude(
      `Create a smart packing list for: ${packingDest}. Organize by: Clothes, Toiletries, Electronics, Documents, Misc. Concise and practical. Include destination-specific items people forget. Add 2 tips to save space and avoid checked bag fees.`
    );
    setPackingResult(r);
    setPackingLoading(false);
  };

  return (
    <div>
      <Section title="Plan your trip">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          <div><Lbl>Destination</Lbl><Inp value={travelDest} onChange={e => setTravelDest(e.target.value)} placeholder="Nashville, Cancun, NYC..." /></div>
          <div><Lbl>Dates (optional)</Lbl><Inp value={travelDates} onChange={e => setTravelDates(e.target.value)} placeholder="July 4th weekend, 5 days..." /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
          <div><Lbl>Total budget ($)</Lbl><Inp value={travelBudget} onChange={e => setTravelBudget(e.target.value)} placeholder="500, 1500, 3000..." /></div>
          <div><Lbl>Travel style</Lbl><SegBtn options={['Budget', 'Mid', 'Luxury']} value={travelStyle} onChange={setTravelStyle} /></div>
        </div>
        <Btn full onClick={planTrip}>Plan my trip ↗</Btn>
        {travelLoading && <Spinner />}
        {travelResult && <AIBox text={travelResult} />}
      </Section>

      <Section title="Smart packing list">
        <Lbl>Trip description</Lbl>
        <AskBox
          value={packingDest}
          onChange={setPackingDest}
          placeholder="Beach trip to Cancun, Nashville in summer, ski trip..."
          loading={packingLoading}
          result={packingResult}
          onAsk={getPacking}
        />
      </Section>
    </div>
  );
}
