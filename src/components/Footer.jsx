import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../css/Footer.css';
import logo from '../assets/logo.svg';

function Footer() {
  const [newsletterOpen, setNewsletterOpen] = useState(false);
  const [newsletterMessage, setNewsletterMessage] = useState('');

  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
    setNewsletterMessage(
      'Demo mode: your email was not sent or saved. Connect a mailing service to enable subscriptions.',
    );
    event.currentTarget.reset();
  };

  const toggleNewsletter = () => {
    setNewsletterOpen((isOpen) => !isOpen);
    setNewsletterMessage('');
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <Link className="footer-logo" to="/" aria-label="Blogr home">
          <img src={logo} alt="Blogr" />
        </Link>
        <div className="footer-links">
          <div className="footer-column">
            <h2>Product</h2>
            <ul>
              <li><Link to="/">Overview</Link></li>
              <li><Link to="/product/pricing">Pricing</Link></li>
              <li><Link to="/product/marketplace">Marketplace</Link></li>
              <li><Link to="/#features">Features</Link></li>
              <li><Link to="/product/integrations">Integrations</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h2>Company</h2>
            <ul>
              <li><Link to="/company/about">About</Link></li>
              <li><Link to="/company/team">Team</Link></li>
              <li><Link to="/company/blog">Blog</Link></li>
              <li><Link to="/company/careers">Careers</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h2>Connect</h2>
            <ul>
              <li><Link to="/connect/contact">Contact</Link></li>
              <li>
                <button
                  className="footer-action-link"
                  type="button"
                  onClick={toggleNewsletter}
                  aria-expanded={newsletterOpen}
                  aria-controls="footer-newsletter"
                >
                  Newsletter
                </button>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/search/results/companies/?keywords=Blogr"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      {newsletterOpen && (
        <form
          className="footer-newsletter"
          id="footer-newsletter"
          onSubmit={handleNewsletterSubmit}
        >
          <div>
            <h2>Get the Blogr newsletter</h2>
            <p>Product news and ideas, delivered occasionally.</p>
          </div>
          <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
          />
          <button type="submit">Subscribe</button>
          <p className="footer-newsletter-status" aria-live="polite">{newsletterMessage}</p>
        </form>
      )}
    </footer>
  );
}

export default Footer;
