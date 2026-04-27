import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Services() {
  const [serviceCity, setServiceCity] = useStorage('serviceCity', 'Tampa, FL');
  const [serviceType, setServiceType] = useState('');
  const [serviceResult, setServiceResult] = useStorage('serviceResult', '');
  const [serviceLoading, setServiceLoading] = useState(false);

  const fetchServices = async () => {
    if (!serviceType.trim()) return;
    setServiceLoading(true);
    setServiceResult('');
    const r = await callClaude(`You are a local services expert. Recommend best places to get "${serviceType}" in ${serviceCity}. Include 3-4 options with: name, area, price range, what makes them worth it, money saving tip. Be specific and practical.`);
    setServiceResult(r);
    setServiceLoading(false);
  };

  return (
    <div>
      <p className="text-sm text-gray-500 mb-3">Find the best local services near you</p>
      <div className="grid grid-cols-2 gap-2 mb-2">
        <div>
          <label className={lbl}>City</label>
          <input className={inp} value={serviceCity} onChange={e => setServiceCity(e.target.value)} />
        </div>
        <div>
          <label className={lbl}>What do you need?</label>
          <input
            className={inp}
            value={serviceType}
            onChange={e => setServiceType(e.target.value)}
            placeholder="tailor, car wash, haircut..."
            onKeyDown={e => e.key === 'Enter' && fetchServices()}
          />
        </div>
      </div>
      <button className={`${btn} w-full`} onClick={fetchServices}>Find services</button>
      {serviceLoading && <Spinner />}
      {serviceResult && <AIBox text={serviceResult} />}
    </div>
  );
}
