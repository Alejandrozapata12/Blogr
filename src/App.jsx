import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import './css/Pages.css';
import Footer from './components/Footer';
import Header from './components/Header';
import Infrastructure from './components/Infrastructure';
import Main from './components/Main';
import NavBar from './components/NavBar';
import Others from './components/Others';
import Up from './components/Up';
import About from './pages/Company/About';
import Blog from './pages/Company/Blog';
import Careers from './pages/Company/Careers';
import Team from './pages/Company/Team';
import Contact from './pages/Connect/Contact';
import Login from './pages/Login/Login';
import Integrations from './pages/Product/Integrations';
import Marketplace from './pages/Product/Marketplace';
import Pricing from './pages/Product/Pricing';

function HashScroll() {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [hash, pathname]);

  return null;
}

function SiteLayout({ children, home = false }) {
  return (
    <div className={`site-layout ${home ? 'site-layout-home' : 'site-layout-inner'}`}>
      {home ? <Header /> : <NavBar />}
      <div className="site-layout-content">{children}</div>
      <Footer />
      <Up />
    </div>
  );
}

function HomePage() {
  return (
    <>
      <Main />
      <Infrastructure />
      <Others />
    </>
  );
}

function App() {
  return (
    <>
      <HashScroll />
      <Routes>
        <Route path="/" element={<SiteLayout home><HomePage /></SiteLayout>} />
        <Route path="/product" element={<Navigate to="/" replace />} />
        <Route path="/product/pricing" element={<SiteLayout><Pricing /></SiteLayout>} />
        <Route path="/product/marketplace" element={<SiteLayout><Marketplace /></SiteLayout>} />
        <Route path="/product/integrations" element={<SiteLayout><Integrations /></SiteLayout>} />
        <Route path="/company" element={<Navigate to="/company/about" replace />} />
        <Route path="/company/about" element={<SiteLayout><About /></SiteLayout>} />
        <Route path="/company/team" element={<SiteLayout><Team /></SiteLayout>} />
        <Route path="/company/blog" element={<SiteLayout><Blog /></SiteLayout>} />
        <Route path="/company/careers" element={<SiteLayout><Careers /></SiteLayout>} />
        <Route path="/connect" element={<Navigate to="/connect/contact" replace />} />
        <Route path="/connect/contact" element={<SiteLayout><Contact /></SiteLayout>} />
        <Route path="/login" element={<SiteLayout><Login /></SiteLayout>} />
        <Route path="/signup" element={<SiteLayout><Login /></SiteLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
