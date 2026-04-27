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
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <TabBar />
        <main className="flex-1 max-w-2xl w-full mx-auto px-4 py-4">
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
        </main>
      </div>
    </BrowserRouter>
  );
}
