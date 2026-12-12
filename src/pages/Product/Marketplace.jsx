import { Link } from 'react-router-dom';

function Marketplace() {
  return (
    <main className="content-page">
      <div className="page-heading">
        <p className="page-eyebrow">Marketplace</p>
        <h1>A place for ideas to grow.</h1>
        <p className="page-lead">
          Explore the concept for a library of themes and tools that can help
          shape a publishing space around your work.
        </p>
      </div>
      <section className="info-panel">
        <h2>Marketplace preview</h2>
        <p>
          This demo does not include live listings or purchases. The marketplace
          page is a preview of where creators could discover ways to customize
          their sites.
        </p>
        <Link className="inline-link" to="/product/integrations">
          Explore integrations <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}

export default Marketplace;