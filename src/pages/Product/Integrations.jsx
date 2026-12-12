import { Link } from 'react-router-dom';

function Integrations() {
  return (
    <main className="content-page">
      <div className="page-heading">
        <p className="page-eyebrow">Integrations</p>
        <h1>Make your workflow your own.</h1>
        <p className="page-lead">
          A preview of how publishing tools can fit into the workflow you
          already use.
        </p>
      </div>
      <section className="info-panel">
        <h2>Integration directory preview</h2>
        <p>
          No third-party services are connected in this demo. A live directory
          will list available integrations and explain what each connection
          shares before you enable it.
        </p>
        <Link className="inline-link" to="/connect/contact">
          Ask us a question <span aria-hidden="true">→</span>
        </Link>
      </section>
    </main>
  );
}

export default Integrations;