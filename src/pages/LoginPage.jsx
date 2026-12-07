import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { useAuth } from '../hooks/useAuth.js';

function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const from = location.state?.from?.pathname ?? '/control';

  function handleSubmit(event) {
    event.preventDefault();
    setError('');

    const isSuccess = login({ username, password });

    if (!isSuccess) {
      setError("Неправильне ім'я користувача або пароль.");
      return;
    }

    navigate(from, { replace: true });
  }

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <h2 className="text-2xl font-bold">Вхід</h2>

      <form onSubmit={handleSubmit} className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">Обліковий запис</legend>

            <label className="label" htmlFor="username">
              Ім'я користувача
            </label>
            <input
              id="username"
              className="input w-full"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />

            <label className="label" htmlFor="password">
              Пароль
            </label>
            <input
              id="password"
              className="input w-full"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </fieldset>

          {error && (
            <div role="alert" className="alert alert-error">
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary">
            Увійти
          </button>

          <p className="text-sm text-base-content/70">
            Навчальний тестовий користувач: student / traffic. Це не секрет — дані є у коді
            клієнтської частини.
          </p>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
