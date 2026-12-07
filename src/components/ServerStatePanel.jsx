import { SIGNAL_LABELS } from '../constants/signals.js';
import { REQUEST_STATUS } from '../constants/requestStatus.js';

function LoadStatusMessage({ loadStatus, loadError, savedSignal, onRetry }) {
  if (loadStatus === REQUEST_STATUS.LOADING) {
    return <p>Завантаження даних світлофора…</p>;
  }

  if (loadStatus === REQUEST_STATUS.ERROR) {
    return (
      <div role="alert" className="server-state-panel__error">
        <p>Не вдалося завантажити збережений серверний стан.</p>
        <p className="server-state-panel__details">{loadError}</p>
        <button type="button" onClick={onRetry}>
          Повторити
        </button>
      </div>
    );
  }

  if (loadStatus === REQUEST_STATUS.SUCCESS) {
    return <p>Збережений на сервері сигнал: {SIGNAL_LABELS[savedSignal]}</p>;
  }

  return null;
}

function SaveStatusMessage({ saveStatus, saveError, savedSignal }) {
  if (saveStatus === REQUEST_STATUS.LOADING) {
    return <p>Збереження…</p>;
  }

  if (saveStatus === REQUEST_STATUS.ERROR) {
    return (
      <div role="alert" className="server-state-panel__error">
        <p>Збереження не підтверджено сервером.</p>
        <p className="server-state-panel__details">{saveError}</p>
      </div>
    );
  }

  if (saveStatus === REQUEST_STATUS.SUCCESS) {
    return <p>Сервер підтвердив збереження: {SIGNAL_LABELS[savedSignal]}</p>;
  }

  return null;
}

function ServerStatePanel({
  loadStatus,
  loadError,
  saveStatus,
  saveError,
  savedSignal,
  onRetry,
  onSave,
}) {
  const isSaveDisabled =
    loadStatus !== REQUEST_STATUS.SUCCESS || saveStatus === REQUEST_STATUS.LOADING;

  return (
    <section className="server-state-panel">
      <LoadStatusMessage
        loadStatus={loadStatus}
        loadError={loadError}
        savedSignal={savedSignal}
        onRetry={onRetry}
      />

      <button type="button" onClick={onSave} disabled={isSaveDisabled}>
        Зберегти поточний сигнал
      </button>

      <SaveStatusMessage saveStatus={saveStatus} saveError={saveError} savedSignal={savedSignal} />
    </section>
  );
}

export default ServerStatePanel;
