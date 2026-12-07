import { useCallback, useEffect, useState } from 'react';
import { TrafficLightsContext } from './TrafficLightsContext.js';
import {
  PHASE_DURATION_MS,
  getNextPhaseIndex,
  getPhaseIndexBySignal,
  getSignalByPhase,
} from '../services/signalCycleService.js';
import { listTrafficLights, updateTrafficLightState } from '../api/trafficLightsApi.js';
import { MAIN_TRAFFIC_LIGHT_ID } from '../constants/signals.js';
import { REQUEST_STATUS } from '../constants/requestStatus.js';

function findMainTrafficLight(trafficLights) {
  return trafficLights.find((trafficLight) => trafficLight.id === MAIN_TRAFFIC_LIGHT_ID);
}

function TrafficLightsProvider({ children }) {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [clickCounts, setClickCounts] = useState({ red: 0, yellow: 0, green: 0 });
  const [orientation, setOrientation] = useState('vertical');

  const [serverTrafficLights, setServerTrafficLights] = useState([]);
  const [loadStatus, setLoadStatus] = useState(REQUEST_STATUS.IDLE);
  const [loadError, setLoadError] = useState(null);
  const [saveStatus, setSaveStatus] = useState(REQUEST_STATUS.IDLE);
  const [saveError, setSaveError] = useState(null);

  const currentSignal = getSignalByPhase(phaseIndex);
  const totalClicks = clickCounts.red + clickCounts.yellow + clickCounts.green;
  const savedSignal = findMainTrafficLight(serverTrafficLights)?.currentSignal ?? null;

  const reloadTrafficLights = useCallback(async () => {
    setLoadStatus(REQUEST_STATUS.LOADING);
    setLoadError(null);

    try {
      const trafficLights = await listTrafficLights();
      const mainTrafficLight = findMainTrafficLight(trafficLights);

      if (!mainTrafficLight) {
        throw new Error(`Traffic light "${MAIN_TRAFFIC_LIGHT_ID}" not found`);
      }

      const savedPhaseIndex = getPhaseIndexBySignal(mainTrafficLight.currentSignal);

      if (savedPhaseIndex === -1) {
        throw new Error(`Unsupported saved signal "${mainTrafficLight.currentSignal}"`);
      }

      setServerTrafficLights(trafficLights);
      setPhaseIndex(savedPhaseIndex);
      setLoadStatus(REQUEST_STATUS.SUCCESS);
    } catch (error) {
      setLoadError(error.message);
      setLoadStatus(REQUEST_STATUS.ERROR);
    }
  }, []);

  useEffect(() => {
    reloadTrafficLights();
  }, [reloadTrafficLights]);

  useEffect(() => {
    if (!isAutomatic) {
      return;
    }

    const timerId = setInterval(() => {
      setPhaseIndex((previous) => getNextPhaseIndex(previous));
    }, PHASE_DURATION_MS);

    return () => clearInterval(timerId);
  }, [isAutomatic]);

  function selectSignal(color) {
    setPhaseIndex(getPhaseIndexBySignal(color));
    setClickCounts((previous) => ({ ...previous, [color]: previous[color] + 1 }));
  }

  function startAutomatic() {
    setIsAutomatic(true);
  }

  function stopAutomatic() {
    setIsAutomatic(false);
  }

  function toggleOrientation() {
    setOrientation((previous) => (previous === 'vertical' ? 'horizontal' : 'vertical'));
  }

  async function saveCurrentSignal() {
    if (saveStatus === REQUEST_STATUS.LOADING) {
      return;
    }

    setSaveStatus(REQUEST_STATUS.LOADING);
    setSaveError(null);

    try {
      const updatedTrafficLight = await updateTrafficLightState(MAIN_TRAFFIC_LIGHT_ID, currentSignal);

      setServerTrafficLights((previous) =>
        previous.map((trafficLight) =>
          trafficLight.id === updatedTrafficLight.id ? updatedTrafficLight : trafficLight
        )
      );
      setSaveStatus(REQUEST_STATUS.SUCCESS);
    } catch (error) {
      setSaveError(error.message);
      setSaveStatus(REQUEST_STATUS.ERROR);
    }
  }

  const value = {
    currentSignal,
    clickCounts,
    totalClicks,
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
  };

  return <TrafficLightsContext.Provider value={value}>{children}</TrafficLightsContext.Provider>;
}

export default TrafficLightsProvider;
