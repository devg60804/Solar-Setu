import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CityProvider } from './context/CityContext';
import { ConfigProvider } from './config-provider';
import Header from './components/Header';
import Hero from './components/Hero';
import HomesSection from './components/HomesSection';
import BusinessSection from './components/BusinessSection';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

// Lazy-loaded admin route
const Admin = React.lazy(() => import('./pages/Admin'));

function AppContent() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <HomesSection />
                <BusinessSection />
                <HowItWorks />
                <FAQ />
              </>
            }
          />
          <Route
            path="/admin"
            element={
              <React.Suspense fallback={<div className="p-8 text-center">Loading admin...</div>}>
                <Admin />
              </React.Suspense>
            }
          />
          <Route
            path="*"
            element={
              <div className="p-12 text-center">
                <h1 className="text-3xl font-bold text-teal mb-4">404 - Page Not Found</h1>
                <p className="text-mist">The page you are looking for does not exist.</p>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <CityProvider>
      <ConfigProvider>
        <AppContent />
      </ConfigProvider>
    </CityProvider>
  );
}

export default App;