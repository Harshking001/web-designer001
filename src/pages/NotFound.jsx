import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-shell" style={{ paddingTop: 100, textAlign: 'center' }}>
      <i className="bi bi-signpost-split" style={{ fontSize: 32, color: 'var(--text-faint)' }} />
      <h1 style={{ fontSize: 26, margin: '16px 0 8px' }}>Page not found</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: 20 }}>That page doesn't exist.</p>
      <Link to="/" className="btn btn-primary">Back home</Link>
    </div>
  );
}
