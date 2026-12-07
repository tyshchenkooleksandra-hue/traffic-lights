function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-3">
        <h2 className="card-title text-2xl">Головна</h2>
        <p>Навчальний застосунок «Світлофор».</p>
        <p>
          На сторінці «Світлофор» видно поточний стан світлофора, а на сторінці «Статистика» —
          лічильники натискань. Після входу стає доступною сторінка «Керування»: ручний вибір
          сигналу, автоматичний цикл, орієнтація і збереження сигналу на сервері.
        </p>
      </div>
    </section>
  );
}

export default HomePage;
