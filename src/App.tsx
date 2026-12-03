import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { SocialSidebar } from './components/SocialSidebar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { CasesPage } from './pages/CasesPage';
import { DesignProjectsPage } from './pages/DesignProjectsPage';
import { PricingPage } from './pages/PricingPage';
import { HowWeWorkPage } from './pages/HowWeWorkPage';
import { TechnologiesPage } from './pages/TechnologiesPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { LegalPage } from './pages/LegalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <SocialSidebar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServicesPage />} />
          <Route path="/cases" element={<CasesPage />} />
          <Route path="/cases/:slug" element={<CasesPage />} />
          <Route path="/design-projects" element={<DesignProjectsPage />} />
          <Route path="/design-projects/:slug" element={<DesignProjectsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/how-we-work" element={<HowWeWorkPage />} />
          <Route path="/analytics" element={<HowWeWorkPage isAnalytics />} />
          <Route path="/technologies" element={<TechnologiesPage />} />
          <Route path="/technologies/:slug" element={<TechnologiesPage />} />
          <Route path="/expertise" element={<ExpertisePage />} />
          <Route path="/expertise/:slug" element={<ExpertisePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/offer" element={<LegalPage type="offer" />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
