import { Link } from 'react-router-dom';
import './NotFoundPage.css';

export default function NotFoundPage() {
  return (
    <main className="not-found-page">
      <h1 className="not-found-title">Page not found</h1>
      <Link className="not-found-link" to="/">Go to home page</Link>
    </main>
  );
}
