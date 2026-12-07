import Light from './Light.jsx';
import { SIGNAL_COLORS } from '../constants/signals.js';

const ORIENTATION_CLASSES = {
  vertical: 'flex-col',
  horizontal: 'flex-row',
};

function TrafficLights({ currentSignal, orientation = 'vertical', isDisabled = false, onSignalSelect }) {
  return (
    <div className={`flex w-fit gap-3 rounded-box bg-neutral p-4 ${ORIENTATION_CLASSES[orientation]}`}>
      {SIGNAL_COLORS.map((color) => (
        <Light
          key={color}
          color={color}
          isActive={color === currentSignal}
          isDisabled={isDisabled}
          onSelect={onSignalSelect}
        />
      ))}
    </div>
  );
}

export default TrafficLights;
