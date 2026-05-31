import Link from 'next/link';

type ShowDetail = {
  id: number;
  name: string;
  image: { original: string } | null;
  rating: { average: number | null };
  genres: string[];
  summary: string | null;
  language: string;
  status: string;
  premiered: string | null;
};

// 👇 params comes from the URL — Next.js passes it automatically
export default async function MovieDetails({
  params,
}: {
  params: { id: string };
}) {
  const res = await fetch(`https://api.tvmaze.com/shows/${params.id}`);

  if (!res.ok) {
    return (
      <div className="detail-container">
        <Link href="/movies" className="back-link">← Back to Movies</Link>
        <p style={{ color: '#aaa', marginTop: '2rem' }}>Show not found.</p>
      </div>
    );
  }
  

  const show: ShowDetail = await res.json();

  // Strip HTML tags from summary — the API returns <p> tags inside the text
  const cleanSummary = show.summary
    ? show.summary.replace(/<[^>]*>/g, '')
    : 'No summary available.';

  return (
    <div className="detail-container">
      <Link href="/movies" className="back-link">← Back to Movies</Link>

      <div className="detail-card">
        {show.image && (
          <img
            src={show.image.original}
            alt={show.name}
            className="detail-poster"
          />
        )}

        <div className="detail-info">
          <h1 className="detail-title">{show.name}</h1>

          <div className="detail-meta">
            <span>⭐ {show.rating.average ?? 'N/A'}</span>
            <span>🌍 {show.language}</span>
            <span>📺 {show.status}</span>
            {show.premiered && <span>📅 {show.premiered}</span>}
          </div>

          <div className="detail-genres">
            {show.genres.map((genre) => (
              <span key={genre} className="genre-tag">{genre}</span>
            ))}
          </div>

          <p className="detail-summary">{cleanSummary}</p>
        </div>
      </div>
    </div>
  );
}