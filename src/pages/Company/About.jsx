import { Link } from 'react-router-dom';

function About() {
  return (
    <main className="content-page">
      <div className="page-heading">
        <p className="page-eyebrow">About Blogr</p>
        <h1>Make room for your ideas.</h1>
        <p className="page-lead">
          Blogr is a publishing platform concept built to help people shape,
          organize, and share their stories online.
        </p>
      </div>

      <section className="info-panel">
        <h2>Publishing should feel simple.</h2>
        <p>
          We believe the tools behind a great story should feel clear and
          approachable. Blogr brings writing, content organization, and the
          essentials of publishing together in one place.
        </p>
      </section>

      <section className="content-grid" aria-label="What matters to us">
        <article className="content-card">
          <h2>Clarity</h2>
          <p>Keep the experience focused so creators can spend more time on their ideas.</p>
        </article>
        <article className="content-card">
          <h2>Flexibility</h2>
          <p>Give every project room to find its own voice and grow at its own pace.</p>
        </article>
        <article className="content-card">
          <h2>Community</h2>
          <p>Make sharing knowledge and learning from one another part of the journey.</p>
        </article>
      </section>

      <Link className="inline-link" to="/company/team">Meet the team <span aria-hidden="true">→</span></Link>
    </main>
  );
}

export default About;