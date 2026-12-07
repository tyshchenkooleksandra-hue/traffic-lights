import { SIGNAL_LABELS } from '../constants/signals.js';

const SIGNAL_BADGE_CLASSES = {
  red: 'badge badge-error',
  yellow: 'badge badge-warning',
  green: 'badge badge-success',
};

function SignalBadge({ signal }) {
  return <span className={SIGNAL_BADGE_CLASSES[signal]}>{SIGNAL_LABELS[signal]}</span>;
}

export default SignalBadge;
