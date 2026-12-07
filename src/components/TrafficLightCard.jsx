import TrafficLights from './TrafficLights.jsx';
import SignalBadge from './SignalBadge.jsx';

function TrafficLightCard({ currentSignal, orientation, disabledReason = null, onSignalSelect }) {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body items-center gap-4 text-center">
        <h3 className="card-title">Світлофор</h3>

        <TrafficLights
          currentSignal={currentSignal}
          orientation={orientation}
          isDisabled={disabledReason !== null}
          onSignalSelect={onSignalSelect}
        />

        <p className="flex flex-wrap items-center justify-center gap-2">
          Активний сигнал: <SignalBadge signal={currentSignal} />
        </p>

        {disabledReason && <p className="text-sm text-base-content/70">{disabledReason}</p>}
      </div>
    </section>
  );
}

export default TrafficLightCard;
