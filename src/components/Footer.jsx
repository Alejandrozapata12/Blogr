import '../css/Footer.css';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src={logo} alt="Blogr Logo" />
        </div>
        <div className="footer-links">
          <div className="footer-column">
            <h4>Product</h4>
            <ul>
              <li><Link to="/product">Overview</Link></li>
              <li><Link to="/product/pricing">Pricing</Link></li>
              <li><Link to="/product/marketplace">Marketplace</Link></li>
              <li><Link to="/product">Features</Link></li>
              <li><Link to="/product/integrations">Integrations</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><Link to="/company/about">About</Link></li>
              <li><Link to="/company/team">Team</Link></li>
              <li><Link to="/company/blog">Blog</Link></li>
              <li><Link to="/company/careers">Careers</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Connect</h4>
            <ul>
              <li><Link to="/connect/contact">Contact</Link></li>
              <li><a href="#newsletter">Newsletter</a></li>
              <li><a href="#linkedin">LinkedIn</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;