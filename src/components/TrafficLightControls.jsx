function TrafficLightControls({ isAutomatic, onStart, onStop, onOrientationToggle }) {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-4">
        <h3 className="card-title">Керування</h3>

        <p>
          {isAutomatic ? (
            <span className="badge badge-primary">Автоматичний режим: працює</span>
          ) : (
            <span className="badge badge-ghost">Ручний режим</span>
          )}
        </p>

        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn btn-primary" onClick={onStart} disabled={isAutomatic}>
            Запустити автоматичний режим
          </button>
          <button
            type="button"
            className="btn btn-error btn-outline"
            onClick={onStop}
            disabled={!isAutomatic}
          >
            Зупинити
          </button>
          <button type="button" className="btn btn-outline" onClick={onOrientationToggle}>
            Змінити орієнтацію
          </button>
        </div>
      </div>
    </section>
  );
}

export default TrafficLightControls;
