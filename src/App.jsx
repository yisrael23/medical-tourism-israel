import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import GlobalStyles from './styles/GlobalStyles';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import PageWrapper from './components/layout/PageWrapper';

// Lazy load pages
const HomePage = React.lazy(() => import('./pages/HomePage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'));
const AboutPage = React.lazy(() => import('./pages/AboutPage'));

// Loading component for Suspense
const LoadingComponent = () => (
  <PageWrapper>
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <p>Loading...</p>
    </div>
  </PageWrapper>
);

// 404 Page
const NotFoundPage = () => (
  <PageWrapper>
    <div style={{ textAlign: 'center', padding: '2rem' }}>
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  </PageWrapper>
);

function App() {
  return (
    <LanguageProvider>
      <GlobalStyles />
      <Router>
        <Header />
        <Suspense fallback={<LoadingComponent />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/treatments" element={<ServicesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
        <Footer />
      </Router>
    </LanguageProvider>
  );
}

export default App;