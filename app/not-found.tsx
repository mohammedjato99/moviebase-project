import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="hero">
      <h1 className="hero-title">404 — Page Not Found</h1>
      <p className="hero-subtitle">
        Looks like this page doesn't exist.
      </p>
      <Link href="/" className="hero-btn">
        Go Home →
      </Link>
    </div>
  );
}