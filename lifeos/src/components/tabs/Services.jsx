import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, Lbl, Inp, Btn } from '../shared/UI';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

export default function Services() {
  const [serviceCity, setServiceCity] = useStorage('serviceCity', 'Tampa, FL');
  const [serviceType, setServiceType] = useState('');
  const [serviceResult, setServiceResult] = useStorage('serviceResult', '');
  const [serviceLoading, setServiceLoading] = useState(false);

  const findServices = async () => {
    setServiceLoading(true);
    setServiceResult('');
    const r = await callClaude(
      `Local services expert. Best places to get "${serviceType}" in ${serviceCity}. 3-4 options with name, area, price range, why worth it, money saving tip.`
    );
    setServiceResult(r);
    setServiceLoading(false);
  };

  return (
    <div>
      <Section title="Best local services near you">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          <div>
            <Lbl>City</Lbl>
            <Inp value={serviceCity} onChange={e => setServiceCity(e.target.value)} />
          </div>
          <div>
            <Lbl>What do you need?</Lbl>
            <Inp
              value={serviceType}
              onChange={e => setServiceType(e.target.value)}
              placeholder="tailor, car wash, haircut..."
              onKeyDown={e => e.key === 'Enter' && findServices()}
            />
          </div>
        </div>
        <Btn full onClick={findServices}>Find services ↗</Btn>
        {serviceLoading && <Spinner />}
        {serviceResult && <AIBox text={serviceResult} />}
      </Section>
    </div>
  );
}
