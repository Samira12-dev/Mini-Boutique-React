import { Link, useNavigate } from 'react-router-dom';

export default function PageNotFound() {
  const navigate = useNavigate();

  return (
    <div className="not-found-page">
      <h1>404</h1>
      <h2>Page introuvable</h2>
      <p>La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <div className="not-found-actions">
        <Link to="/" className="btn-home">Retour à l'accueil</Link>
        <button onClick={() => navigate(-1)} className="btn-back">Page précédente</button>
      </div>
    </div>
  );
}