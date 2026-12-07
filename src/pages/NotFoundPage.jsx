import { Link } from 'react-router';

function NotFoundPage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-3">
        <h2 className="card-title text-2xl">Сторінку не знайдено</h2>
        <p>За цією адресою нічого немає.</p>
        <div className="card-actions">
          <Link to="/" className="btn btn-primary">
            Повернутися на головну
          </Link>
        </div>
      </div>
    </section>
  );
}

export default NotFoundPage;
