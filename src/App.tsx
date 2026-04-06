import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Home } from './Home';
import { Destinations, Hotels, ArticleDetail } from './Pages';
import { VIP, PlatinumCasino } from './VIPPages';
import { Dining, TravelTips, About } from './InfoPages';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/:slug" element={<Destinations />} /> {/* For simplicity, using same component */}
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/hotels/:slug" element={<ArticleDetail />} />
        <Route path="/dining" element={<Dining />} />
        <Route path="/vip" element={<VIP />} />
        <Route path="/vip/platinum-casino" element={<PlatinumCasino />} />
        <Route path="/travel-tips" element={<TravelTips />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </Router>
  );
}

