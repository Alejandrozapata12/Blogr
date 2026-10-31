import Footer from '../../components/Footer';
import '../../css/Pricing.css';
import { Link } from 'react-router-dom';


function Pricing() {
  return (
    <div>
      <h1>Pricing</h1>
      <p>This is the pricing page.</p>
      <div className="pricing-content">
        <h2>Our Pricing Plans</h2>
        <p>Choose the plan that best fits your needs.</p>
        <ul>
          <li>Basic Plan: $10/month</li>
          <li>Pro Plan: $20/month</li>
          <li>Enterprise Plan: Contact us for pricing</li>
        </ul>
      </div>
      <div className="pricing-actions">
        <Link className="pricing-home-button" to="/">&larr; Volver al inicio</Link>
      </div>
      <Footer />
    </div>
  )
}

export default Pricing;