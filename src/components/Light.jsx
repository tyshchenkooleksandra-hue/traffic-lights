import { SIGNAL_LABELS } from '../constants/signals.js';

const LIGHT_STYLES = {
  red: {
    active: 'bg-red-500 shadow-lg shadow-red-500/40 scale-110',
    inactive: 'bg-red-950/30',
  },
  yellow: {
    active: 'bg-yellow-400 shadow-lg shadow-yellow-400/40 scale-110',
    inactive: 'bg-yellow-950/30',
  },
  green: {
    active: 'bg-green-500 shadow-lg shadow-green-500/40 scale-110',
    inactive: 'bg-green-950/30',
  },
};

function Light({ color, isActive, isDisabled, onSelect }) {
  const styles = LIGHT_STYLES[color];

  return (
    <button
      type="button"
      className={`size-16 rounded-full transition duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-content disabled:cursor-not-allowed ${
        isActive ? styles.active : styles.inactive
      }`}
      aria-label={SIGNAL_LABELS[color]}
      aria-pressed={isActive}
      disabled={isDisabled}
      onClick={() => onSelect(color)}
    />
  );
}

export default Light;
