const stories = [
  {
    category: 'Creative process',
    title: 'Finding a rhythm for your next big idea',
    summary: 'A few practical ways to turn a blank page into a writing habit.',
    detail:
      'Start with a small, repeatable window of time. Capture rough notes without editing, then return later to shape the strongest idea into a story your readers can follow.',
  },
  {
    category: 'Publishing',
    title: 'Make your content easier to explore',
    summary: 'Simple structure can help readers find what matters to them.',
    detail:
      'Clear titles, useful categories, and consistent formatting make a growing library feel welcoming. Think about the questions your readers bring and make the path to useful content obvious.',
  },
  {
    category: 'Community',
    title: 'Build a conversation around your work',
    summary: 'Publishing is the start of a relationship, not the end of one.',
    detail:
      'Invite thoughtful responses, ask specific questions, and make time to participate. Small, genuine interactions can turn a post into an ongoing conversation.',
  },
];

function Blog() {
  return (
    <main className="content-page">
      <div className="page-heading">
        <p className="page-eyebrow">The Blogr journal</p>
        <h1>Ideas worth sharing.</h1>
        <p className="page-lead">
          Notes and inspiration for people who love making things for the web.
        </p>
      </div>
      <section className="content-grid story-grid" aria-label="Latest stories">
        {stories.map((story) => (
          <article className="content-card story-card" key={story.title}>
            <p className="card-kicker">{story.category}</p>
            <h2>{story.title}</h2>
            <p>{story.summary}</p>
            <details>
              <summary>Read the story</summary>
              <p>{story.detail}</p>
            </details>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Blog;