import TrafficLightCard from '../components/TrafficLightCard.jsx';
import TrafficLightControls from '../components/TrafficLightControls.jsx';
import ServerStatePanel from '../components/ServerStatePanel.jsx';
import { useTrafficLights } from '../hooks/useTrafficLights.js';

function ControlPage() {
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
        <TrafficLightCard
          currentSignal={currentSignal}
          orientation={orientation}
          disabledReason={
            isAutomatic ? 'Ручний вибір сигналу недоступний, поки працює автоматичний режим.' : null
          }
          onSignalSelect={selectSignal}
        />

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

export default ControlPage;
