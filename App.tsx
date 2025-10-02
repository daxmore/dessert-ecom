
import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Desserts from './pages/Desserts';
import DessertDetail from './pages/DessertDetail';
import About from './pages/About';
import Contact from './pages/Contact';

export type Page = 'home' | 'desserts' | 'about' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDessertId, setSelectedDessertId] = useState<number | null>(null);

  const navigateTo = useCallback((page: Page, dessertId: number | null = null) => {
    window.scrollTo(0, 0);
    setCurrentPage(page);
    setSelectedDessertId(dessertId);
  }, []);
  
  const showDessertDetail = selectedDessertId !== null;
  const pageKey = showDessertDetail ? `dessert-${selectedDessertId}` : currentPage;

  const renderContent = () => {
    if (showDessertDetail) {
      return <DessertDetail key={pageKey} dessertId={selectedDessertId} navigateTo={navigateTo} />;
    }

    switch (currentPage) {
      case 'home':
        return <Home key={pageKey} navigateTo={navigateTo} />;
      case 'desserts':
        return <Desserts key={pageKey} navigateTo={navigateTo} />;
      case 'about':
        return <About key={pageKey} />;
      case 'contact':
        return <Contact key={pageKey} />;
      default:
        return <Home key={pageKey} navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="font-body text-neutral bg-[#FFF5F8]">
      <Navbar navigateTo={navigateTo} />
      <main className="min-h-screen">
        <AnimatePresence mode="wait">
          {renderContent()}
        </AnimatePresence>
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};

export default App;
