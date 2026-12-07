import { Link } from 'react-router';
import TrafficLightCard from '../components/TrafficLightCard.jsx';
import { useTrafficLights } from '../hooks/useTrafficLights.js';
import { useAuth } from '../hooks/useAuth.js';
import { getModeLabel } from '../services/trafficLightLabelService.js';

function TrafficLightPage() {
  const { currentSignal, orientation, isAutomatic } = useTrafficLights();
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Світлофор</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <TrafficLightCard
          currentSignal={currentSignal}
          orientation={orientation}
          disabledReason="Тут показано лише поточний стан світлофора."
        />

        <section className="card bg-base-100 shadow-sm">
          <div className="card-body gap-4">
            <h3 className="card-title">Керування</h3>
            <p>Режим: {getModeLabel(isAutomatic)}</p>

            {isAuthenticated ? (
              <div className="card-actions">
                <Link to="/control" className="btn btn-primary">
                  Перейти до керування
                </Link>
              </div>
            ) : (
              <>
                <p className="text-sm text-base-content/70">
                  Увійдіть, щоб керувати світлофором і змінювати збережений серверний стан.
                </p>
                <div className="card-actions">
                  <Link to="/login" className="btn btn-primary">
                    Увійти
                  </Link>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default TrafficLightPage;
