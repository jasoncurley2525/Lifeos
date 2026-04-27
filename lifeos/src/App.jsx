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
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <TabBar />
        <main className="flex-1 p-4 max-w-4xl mx-auto w-full">
          <Routes>
            <Route path="/" element={<Navigate to="/grocery" replace />} />
            <Route path="/grocery" element={<Grocery />} />
            <Route path="/dining" element={<Dining />} />
            <Route path="/services" element={<Services />} />
            <Route path="/finance" element={<Finance />} />
            <Route path="/fitness" element={<Fitness />} />
            <Route path="/travel" element={<Travel />} />
            <Route path="/shopping" element={<Shopping />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
