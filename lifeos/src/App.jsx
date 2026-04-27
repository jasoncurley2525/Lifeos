import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Layout/Header';
import TabBar from './components/Layout/TabBar';
import Grocery from './components/tabs/Grocery';
import Dining from './components/tabs/Dining';
import Services from './components/tabs/Services';
import Finance from './components/tabs/Finance';
import Fitness from './components/tabs/Fitness';
import Travel from './components/tabs/Travel';
import Shopping from './components/tabs/Shopping';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'sans-serif', maxWidth: 680, margin: '0 auto', padding: '1rem', color: 'var(--color-text-primary)' }}>
        <Header />
        <TabBar />
        <Routes>
          <Route path="/" element={<Navigate to="/grocery" replace />} />
          <Route path="/grocery"  element={<Grocery />}  />
          <Route path="/dining"   element={<Dining />}   />
          <Route path="/services" element={<Services />} />
          <Route path="/finance"  element={<Finance />}  />
          <Route path="/fitness"  element={<Fitness />}  />
          <Route path="/travel"   element={<Travel />}   />
          <Route path="/shopping" element={<Shopping />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
