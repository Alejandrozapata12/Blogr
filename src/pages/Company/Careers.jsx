import { Link } from 'react-router-dom';

function Careers() {
  return (
    <main className="content-page">
      <div className="page-heading">
        <p className="page-eyebrow">Careers</p>
        <h1>Help shape what comes next.</h1>
        <p className="page-lead">
          We value thoughtful work, open collaboration, and making useful tools
          for people who create.
        </p>
      </div>
      <section className="info-panel careers-panel">
        <h2>No open roles right now</h2>
        <p>
          There are no listed openings at the moment. If you would like to
          introduce yourself or share what you could bring to Blogr, we would
          still love to hear from you.
        </p>
        <Link className="primary-button" to="/connect/contact?topic=careers">
          Get in touch
        </Link>
      </section>
    </main>
  );
}

export default Careers;