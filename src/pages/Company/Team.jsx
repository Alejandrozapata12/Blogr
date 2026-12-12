import { Link } from 'react-router-dom';

const teams = [
  {
    name: 'Product',
    description: 'Shapes thoughtful publishing experiences from first idea to final detail.',
  },
  {
    name: 'Engineering',
    description: 'Builds reliable, accessible tools that make the platform work.',
  },
  {
    name: 'Community',
    description: 'Listens to creators and helps make Blogr better for everyone.',
  },
];

function Team() {
  return (
    <main className="content-page">
      <div className="page-heading">
        <p className="page-eyebrow">Our team</p>
        <h1>Different skills. One shared goal.</h1>
        <p className="page-lead">
          Blogr brings product, engineering, and community perspectives together
          around a better publishing experience.
        </p>
      </div>
      <section className="content-grid" aria-label="Teams at Blogr">
        {teams.map((team) => (
          <article className="content-card team-card" key={team.name}>
            <span className="team-mark" aria-hidden="true">{team.name.slice(0, 1)}</span>
            <h2>{team.name}</h2>
            <p>{team.description}</p>
          </article>
        ))}
      </section>
      <p className="page-callout">
        Want to build with us? <Link to="/company/careers">Explore careers</Link>
      </p>
    </main>
  );
}

export default Team;