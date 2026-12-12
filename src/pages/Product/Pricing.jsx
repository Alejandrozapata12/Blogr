import { FiArrowUpRight, FiCheck, FiLayers, FiShield, FiZap } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import '../../css/Pricing.css';

const plans = [
  {
    name: 'Starter',
    description: 'Everything you need to get your project started.',
    price: '$10',
    period: '/ month',
    icon: FiLayers,
    features: ['A simple way to get started', 'Room to grow your ideas'],
    action: 'Choose Starter',
    to: '/signup',
  },
  {
    name: 'Pro',
    description: 'More tools to take your ideas further.',
    price: '$20',
    period: '/ month',
    icon: FiZap,
    features: ['For growing projects', 'More space for your ideas'],
    action: 'Choose Pro',
    to: '/signup',
    featured: true,
  },
  {
    name: 'Enterprise',
    description: 'A tailored solution for your team.',
    price: 'Let’s talk',
    period: 'custom plans',
    icon: FiShield,
    features: ['A proposal tailored to you', 'Personalized guidance'],
    action: 'Contact our team',
    to: '/connect/contact',
  },
];

function Pricing() {
  return (
    <main className="pricing-page">
      <div className="pricing-content">
        <div className="pricing-eyebrow">
          <span className="pricing-eyebrow-dot" />
          Simple plans, big ideas
        </div>
        <h1>Choose your next step.</h1>
        <p className="pricing-intro">
          Start with what you need today. There is always room to grow.
        </p>

        <div className="pricing-grid">
          {plans.map((plan, index) => {
            const PlanIcon = plan.icon;

            return (
              <article
                className={`pricing-card${plan.featured ? ' pricing-card-featured' : ''}`}
                key={plan.name}
                style={{ '--card-index': index }}
              >
                {plan.featured && <span className="pricing-badge">Most popular</span>}
                <div className="pricing-icon">
                  <PlanIcon aria-hidden="true" />
                </div>
                <h2>{plan.name}</h2>
                <p className="pricing-description">{plan.description}</p>

                <div className="pricing-price">
                  <span className={plan.price === 'Hablemos' ? 'pricing-custom-price' : ''}>
                    {plan.price}
                  </span>
                  <span className="pricing-period">{plan.period}</span>
                </div>

                <ul className="pricing-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="pricing-check">
                        <FiCheck aria-hidden="true" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  className={`pricing-button${plan.featured ? ' pricing-button-featured' : ''}`}
                  to={plan.to}
                >
                  {plan.action}
                  <FiArrowUpRight aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
        <p className="pricing-note">Have questions? We are here to help you choose.</p>
      </div>
      <div className="pricing-actions">
        <Link className="pricing-home-button" to="/">← Back to home</Link>
      </div>
    </main>
  );
}

export default Pricing;
