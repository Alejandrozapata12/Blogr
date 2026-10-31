import './App.css';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Main from './components/Main';
import Infrastructure from './components/Infrastructure';
import Others from './components/Others';
import Footer from './components/Footer';
import Up from './components/Up';
import Pricing from './pages/Product/Pricing';

function PlaceholderPage({ title }) {
  return (
    <main>
      <h1>{title}</h1>
      <Link to="/">Back to home</Link>
    </main>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={(
        <>
          <Header />
          <Main />
          <Infrastructure />
          <Others />
          <Footer />
          <Up />
        </>
      )} />
      <Route path="/product" element={<Navigate to="/product/pricing" replace />} />
      <Route path="/product/pricing" element={<Pricing />} />
      <Route path="/product/marketplace" element={<PlaceholderPage title="Marketplace" />} />
      <Route path="/product/integrations" element={<PlaceholderPage title="Integrations" />} />
      <Route path="/company" element={<Navigate to="/company/about" replace />} />
      <Route path="/company/about" element={<PlaceholderPage title="About" />} />
      <Route path="/company/team" element={<PlaceholderPage title="Team" />} />
      <Route path="/company/blog" element={<PlaceholderPage title="Blog" />} />
      <Route path="/company/careers" element={<PlaceholderPage title="Careers" />} />
      <Route path="/connect" element={<Navigate to="/connect/contact" replace />} />
      <Route path="/connect/contact" element={<PlaceholderPage title="Contact" />} />
      <Route path="/login" element={<PlaceholderPage title="Login" />} />
      <Route path="/signup" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App;
