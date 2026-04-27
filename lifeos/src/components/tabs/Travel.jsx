import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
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

  const fetchTravel = async () => {
    if (!travelDest.trim()) return;
    setTravelLoading(true);
    setTravelResult('');
    const r = await callClaude(`You are a travel expert focused on saving money and time. Plan a trip to ${travelDest} ${travelDates ? `around ${travelDates}` : ''} with a ${travelBudget ? `$${travelBudget} budget` : 'flexible budget'} and ${travelStyle} travel style. Include: best time to book flights and estimated cost, top 3 hotel or accommodation picks with price range, top 5 must-do activities (mix of free and paid), best local food spots, and 3 money saving travel hacks specific to this destination. Be specific and practical.`);
    setTravelResult(r);
    setTravelLoading(false);
  };

  const fetchPacking = async () => {
    if (!packingDest.trim()) return;
    setPackingLoading(true);
    setPackingResult('');
    const r = await callClaude(`Create a smart packing list for a trip to ${packingDest}. Organize by category: Clothes, Toiletries, Electronics, Documents, Misc. Keep it concise and practical. Include any destination-specific items people often forget. Also add 2 packing tips to save space and avoid checked bag fees.`);
    setPackingResult(r);
    setPackingLoading(false);
  };

  return (
    <div>
      <p className="text-sm text-gray-500 mb-3">Plan any trip — flights, hotels, activities, and money saving hacks</p>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <div>
          <label className={lbl}>Destination</label>
          <input className={inp} value={travelDest} onChange={e => setTravelDest(e.target.value)} placeholder="Nashville, Cancun, NYC..." />
        </div>
        <div>
          <label className={lbl}>Dates (optional)</label>
          <input className={inp} value={travelDates} onChange={e => setTravelDates(e.target.value)} placeholder="July 4th weekend, 5 days..." />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div>
          <label className={lbl}>Total budget ($)</label>
          <input className={inp} value={travelBudget} onChange={e => setTravelBudget(e.target.value)} placeholder="500, 1500, 3000..." />
        </div>
        <div>
          <label className={lbl}>Travel style</label>
          <div className="flex gap-1.5">
            {['Budget', 'Mid', 'Luxury'].map(s => (
              <button
                key={s}
                onClick={() => setTravelStyle(s)}
                className={`${btn} flex-1 text-xs py-2 ${travelStyle === s ? 'border-gray-900 font-semibold' : 'border-gray-200 font-normal'}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
      <button className={`${btn} w-full`} onClick={fetchTravel}>Plan my trip</button>
      {travelLoading && <Spinner />}
      {travelResult && <AIBox text={travelResult} />}

      <div className="mt-5 border-t border-gray-200 pt-4">
        <p className="text-sm font-medium mb-2">Smart packing list</p>
        <label className={lbl}>Where are you going?</label>
        <div className="flex gap-2">
          <input
            className={`${inp} flex-1`}
            value={packingDest}
            onChange={e => setPackingDest(e.target.value)}
            placeholder="Beach trip, Nashville in summer, ski trip..."
            onKeyDown={e => e.key === 'Enter' && fetchPacking()}
          />
          <button className={btn} onClick={fetchPacking}>Generate list</button>
        </div>
        {packingLoading && <Spinner />}
        {packingResult && <AIBox text={packingResult} />}
      </div>
    </div>
  );
}
