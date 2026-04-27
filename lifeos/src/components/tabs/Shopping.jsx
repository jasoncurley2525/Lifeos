import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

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

  const fetchShop = async () => {
    if (!shopItem.trim()) return;
    setShopLoading(true);
    setShopResult('');
    const r = await callClaude(`You are a smart shopping assistant. I want to buy: "${shopItem}"${shopBudget ? ` with a budget of $${shopBudget}` : ''}. Give me: best 3-4 places to buy this (online and in store) with estimated prices, best time of year to buy for lowest price, any current deals or discount codes likely available, and whether I should buy now or wait. Be specific and money-focused.`);
    setShopResult(r);
    setShopLoading(false);
  };

  const fetchDupe = async () => {
    if (!dupeItem.trim()) return;
    setDupeLoading(true);
    setDupeResult('');
    const r = await callClaude(`You are a product dupe expert. Find me the best affordable alternatives or dupes for: "${dupeItem}". Give 3-4 options with: product name, brand, estimated price, where to buy, and how it compares to the original. Focus on best value — similar quality at much lower price.`);
    setDupeResult(r);
    setDupeLoading(false);
  };

  const addWishlist = () => {
    if (!wishInput.trim()) return;
    setWishlist([...wishlist, { item: wishInput, added: new Date().toLocaleDateString() }]);
    setWishInput('');
  };

  const removeWish = (i) => setWishlist(wishlist.filter((_, idx) => idx !== i));

  const findPrice = (item) => {
    setShopItem(item);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      <p className="text-sm text-gray-500 mb-3">Find the best prices, dupes, and deals on anything</p>

      {/* Price finder */}
      <div className="mb-5">
        <p className="text-sm font-medium mb-2">Best price finder</p>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <div>
            <label className={lbl}>What do you want to buy?</label>
            <input className={inp} value={shopItem} onChange={e => setShopItem(e.target.value)} placeholder="Jos A Bank tux, Nike shoes..." />
          </div>
          <div>
            <label className={lbl}>Your budget ($)</label>
            <input className={inp} value={shopBudget} onChange={e => setShopBudget(e.target.value)} placeholder="150, 300..." />
          </div>
        </div>
        <button className={`${btn} w-full`} onClick={fetchShop}>Find best prices</button>
        {shopLoading && <Spinner />}
        {shopResult && <AIBox text={shopResult} />}
      </div>

      {/* Dupe finder */}
      <div className="border-t border-gray-200 pt-4 mb-5">
        <p className="text-sm font-medium mb-2">Dupe finder</p>
        <label className={lbl}>What expensive item do you want a dupe for?</label>
        <div className="flex gap-2">
          <input
            className={`${inp} flex-1`}
            value={dupeItem}
            onChange={e => setDupeItem(e.target.value)}
            placeholder="Lululemon leggings, Allbirds shoes, Le Creuset..."
            onKeyDown={e => e.key === 'Enter' && fetchDupe()}
          />
          <button className={btn} onClick={fetchDupe}>Find dupes</button>
        </div>
        {dupeLoading && <Spinner />}
        {dupeResult && <AIBox text={dupeResult} />}
      </div>

      {/* Wishlist */}
      <div className="border-t border-gray-200 pt-4">
        <p className="text-sm font-medium mb-1">Wishlist tracker</p>
        <p className="text-xs text-gray-500 mb-2">Track items you want to buy — saved automatically</p>
        <div className="flex gap-2 mb-3">
          <input
            className={`${inp} flex-1`}
            value={wishInput}
            onChange={e => setWishInput(e.target.value)}
            placeholder="Add item to wishlist..."
            onKeyDown={e => e.key === 'Enter' && addWishlist()}
          />
          <button className={btn} onClick={addWishlist}>Add</button>
        </div>
        {wishlist.length === 0 && (
          <p className="text-xs text-gray-500">No items yet — add something above</p>
        )}
        {wishlist.map((w, i) => (
          <div key={i} className="flex justify-between items-center bg-white border border-gray-200 rounded-xl px-4 py-2.5 mb-2">
            <div>
              <div className="text-sm font-medium text-gray-900">{w.item}</div>
              <div className="text-xs text-gray-500">Added {w.added}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => findPrice(w.item)} className={`${btn} text-xs py-1 px-3`}>Find price</button>
              <button onClick={() => removeWish(i)}     className={`${btn} text-xs py-1 px-3 text-red-600`}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
