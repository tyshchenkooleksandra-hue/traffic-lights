import SignalBadge from './SignalBadge.jsx';
import { SIGNAL_COLORS, SIGNAL_LABELS } from '../constants/signals.js';
import { getModeLabel, getOrientationLabel } from '../services/trafficLightLabelService.js';

function StatsBar({ clickCounts, totalClicks, currentSignal, orientation, isAutomatic }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Статистика</h2>

      <div className="stats stats-vertical w-full bg-base-100 shadow-sm lg:stats-horizontal">
        {SIGNAL_COLORS.map((color) => (
          <div key={color} className="stat">
            <div className="stat-title">Натискання: {SIGNAL_LABELS[color]}</div>
            <div className="stat-value">{clickCounts[color]}</div>
          </div>
        ))}

        <div className="stat">
          <div className="stat-title">Усього натискань</div>
          <div className="stat-value text-primary">{totalClicks}</div>
        </div>
      </div>

      <div className="stats stats-vertical w-full bg-base-100 shadow-sm lg:stats-horizontal">
        <div className="stat">
          <div className="stat-title">Поточний сигнал</div>
          <div className="stat-value text-lg">
            <SignalBadge signal={currentSignal} />
          </div>
        </div>

        <div className="stat">
          <div className="stat-title">Орієнтація</div>
          <div className="stat-value text-lg">{getOrientationLabel(orientation)}</div>
        </div>

        <div className="stat">
          <div className="stat-title">Режим</div>
          <div className="stat-value text-lg">{getModeLabel(isAutomatic)}</div>
        </div>
      </div>
    </section>
  );
}

export default StatsBar;
