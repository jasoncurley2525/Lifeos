import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, Row, Lbl, Inp, Btn, AskBox } from '../shared/UI';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';
import Card from '../shared/Card';

export default function Shopping() {
  const [shopItem,   setShopItem]   = useState('');
  const [shopBudget, setShopBudget] = useState('');
  const [shopResult, setShopResult] = useStorage('shopResult', '');
  const [shopLoading, setShopLoading] = useState(false);
  const [dupeItem,   setDupeItem]   = useState('');
  const [dupeResult, setDupeResult] = useStorage('dupeResult', '');
  const [dupeLoading, setDupeLoading] = useState(false);
  const [wishlist,   setWishlist]   = useStorage('wishlist', []);
  const [wishInput,  setWishInput]  = useState('');

  const findPrices = async () => {
    setShopLoading(true);
    setShopResult('');
    const r = await callClaude(
      `Smart shopping assistant. I want to buy: "${shopItem}"${shopBudget ? ` with budget $${shopBudget}` : ''}. Best 3-4 places to buy online and in store with prices, best time of year to buy, current deals or coupon codes likely available, buy now or wait advice. Be specific and money-focused.`
    );
    setShopResult(r);
    setShopLoading(false);
  };

  const findDupe = async () => {
    setDupeLoading(true);
    setDupeResult('');
    const r = await callClaude(
      `Product dupe expert. Find best affordable alternatives for: "${dupeItem}". Give 3-4 options with product name, brand, price, where to buy, and honest comparison to original. Focus on best value at lowest price.`
    );
    setDupeResult(r);
    setDupeLoading(false);
  };

  const addWish = () => {
    if (!wishInput.trim()) return;
    setWishlist([...wishlist, { item: wishInput, added: new Date().toLocaleDateString() }]);
    setWishInput('');
  };

  const removeWish = (i) => {
    setWishlist(wishlist.filter((_, idx) => idx !== i));
  };

  return (
    <div>
      <Section title="Best price finder">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
          <div><Lbl>What do you want to buy?</Lbl><Inp value={shopItem} onChange={e => setShopItem(e.target.value)} placeholder="Jos A Bank tux, Nike shoes..." /></div>
          <div><Lbl>Your budget ($)</Lbl><Inp value={shopBudget} onChange={e => setShopBudget(e.target.value)} placeholder="150, 300..." /></div>
        </div>
        <Btn full onClick={findPrices}>Find best prices ↗</Btn>
        {shopLoading && <Spinner />}
        {shopResult && <AIBox text={shopResult} />}
      </Section>

      <Section title="Dupe finder">
        <Lbl>What expensive item do you want a cheaper alternative for?</Lbl>
        <AskBox
          value={dupeItem}
          onChange={setDupeItem}
          placeholder="Lululemon leggings, Allbirds shoes, Le Creuset..."
          loading={dupeLoading}
          result={dupeResult}
          onAsk={findDupe}
        />
      </Section>

      <Section title="Wishlist">
        <Row>
          <Inp
            style={{ flex: 1 }}
            value={wishInput}
            onChange={e => setWishInput(e.target.value)}
            placeholder="Add item to track..."
            onKeyDown={e => e.key === 'Enter' && addWish()}
          />
          <Btn onClick={addWish}>Add</Btn>
        </Row>
        {wishlist.length === 0 && (
          <div style={{ fontSize: 13, color: 'var(--color-text-secondary)', textAlign: 'center', padding: '1.5rem', background: 'var(--color-background-secondary)', borderRadius: 12 }}>
            Your wishlist is empty — add items above to track them
          </div>
        )}
        {wishlist.map((w, i) => (
          <Card key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{w.item}</div>
              <div style={{ fontSize: 11, color: 'var(--color-text-secondary)', marginTop: 2 }}>Added {w.added}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <Btn style={{ fontSize: 12, padding: '5px 12px' }} onClick={() => { setShopItem(w.item); window.scrollTo(0, 0); }}>Find price ↗</Btn>
              <Btn style={{ fontSize: 12, padding: '5px 12px', color: '#A32D2D' }} onClick={() => removeWish(i)}>Remove</Btn>
            </div>
          </Card>
        ))}
      </Section>
    </div>
  );
}
