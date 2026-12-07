import SignalBadge from './SignalBadge.jsx';
import { SIGNAL_LABELS } from '../constants/signals.js';
import { REQUEST_STATUS } from '../constants/requestStatus.js';

function LoadStatusMessage({ loadStatus, loadError, savedSignal, onRetry }) {
  if (loadStatus === REQUEST_STATUS.LOADING) {
    return (
      <div role="status" className="alert alert-info">
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        <span>Завантаження даних світлофора…</span>
      </div>
    );
  }

  if (loadStatus === REQUEST_STATUS.ERROR) {
    return (
      <div role="alert" className="alert alert-error flex-wrap">
        <div className="flex flex-1 flex-col gap-1">
          <span className="font-semibold">Не вдалося завантажити збережений серверний стан.</span>
          <span className="text-sm break-all">{loadError}</span>
        </div>
        <button type="button" className="btn btn-sm" onClick={onRetry}>
          Повторити
        </button>
      </div>
    );
  }

  if (loadStatus === REQUEST_STATUS.SUCCESS) {
    return (
      <p className="flex flex-wrap items-center gap-2">
        Збережений на сервері сигнал: <SignalBadge signal={savedSignal} />
      </p>
    );
  }

  return null;
}

function SaveStatusMessage({ saveStatus, saveError, savedSignal }) {
  if (saveStatus === REQUEST_STATUS.ERROR) {
    return (
      <div role="alert" className="alert alert-error">
        <div className="flex flex-col gap-1">
          <span className="font-semibold">Збереження не підтверджено сервером.</span>
          <span className="text-sm break-all">{saveError}</span>
        </div>
      </div>
    );
  }

  if (saveStatus === REQUEST_STATUS.SUCCESS) {
    return (
      <div role="status" className="alert alert-success">
        <span>Сервер підтвердив збереження: {SIGNAL_LABELS[savedSignal]}</span>
      </div>
    );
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
  const isLoaded = loadStatus === REQUEST_STATUS.SUCCESS;
  const isSaving = saveStatus === REQUEST_STATUS.LOADING;

  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h3 className="card-title">Серверний стан</h3>

        <LoadStatusMessage
          loadStatus={loadStatus}
          loadError={loadError}
          savedSignal={savedSignal}
          onRetry={onRetry}
        />

        <div className="flex flex-col gap-2">
          <button
            type="button"
            className="btn btn-outline self-start"
            onClick={onSave}
            disabled={!isLoaded || isSaving}
            aria-busy={isSaving}
          >
            {isSaving && <span className="loading loading-spinner loading-sm" aria-hidden="true" />}
            {isSaving ? 'Збереження…' : 'Зберегти поточний сигнал'}
          </button>

          {!isLoaded && (
            <p className="text-sm text-base-content/70">
              Збереження недоступне, поки не завантажено серверний стан.
            </p>
          )}

          {isSaving && (
            <p className="text-sm text-base-content/70">
              Збереження тимчасово недоступне, поки попередній запит не завершено.
            </p>
          )}
        </div>

        <SaveStatusMessage saveStatus={saveStatus} saveError={saveError} savedSignal={savedSignal} />
      </div>
    </section>
  );
}

export default ServerStatePanel;
