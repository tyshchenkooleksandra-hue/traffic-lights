import TrafficLights from '../components/TrafficLights.jsx';
import TrafficLightControls from '../components/TrafficLightControls.jsx';
import ServerStatePanel from '../components/ServerStatePanel.jsx';
import SignalBadge from '../components/SignalBadge.jsx';
import { useTrafficLights } from '../hooks/useTrafficLights.js';

function TrafficLightPage() {
  const {
    currentSignal,
    orientation,
    isAutomatic,
    selectSignal,
    startAutomatic,
    stopAutomatic,
    toggleOrientation,
    savedSignal,
    loadStatus,
    loadError,
    saveStatus,
    saveError,
    reloadTrafficLights,
    saveCurrentSignal,
  } = useTrafficLights();

  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Керування світлофором</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-4 text-center">
            <h3 className="card-title">Світлофор</h3>

            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              isDisabled={isAutomatic}
              onSignalSelect={selectSignal}
            />

            <p className="flex flex-wrap items-center justify-center gap-2">
              Активний сигнал: <SignalBadge signal={currentSignal} />
            </p>

            {isAutomatic && (
              <p className="text-sm text-base-content/70">
                Ручний вибір сигналу недоступний, поки працює автоматичний режим.
              </p>
            )}
          </div>
        </section>

        <div className="flex flex-col gap-6">
          <TrafficLightControls
            isAutomatic={isAutomatic}
            onStart={startAutomatic}
            onStop={stopAutomatic}
            onOrientationToggle={toggleOrientation}
          />

          <ServerStatePanel
            loadStatus={loadStatus}
            loadError={loadError}
            saveStatus={saveStatus}
            saveError={saveError}
            savedSignal={savedSignal}
            onRetry={reloadTrafficLights}
            onSave={saveCurrentSignal}
          />
        </div>
      </div>
    </div>
  );
}

export default TrafficLightPage;
