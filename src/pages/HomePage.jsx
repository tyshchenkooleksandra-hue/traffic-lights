function HomePage() {
  return (
    <section className="card bg-base-100 shadow-sm">
      <div className="card-body gap-3">
        <h2 className="card-title text-2xl">Головна</h2>
        <p>Навчальний застосунок «Світлофор».</p>
        <p>
          На сторінці «Світлофор» можна вручну обирати сигнал, запускати автоматичний цикл і
          змінювати орієнтацію. На сторінці «Статистика» відображаються лічильники натискань і
          поточний стан світлофора.
        </p>
      </div>
    </section>
  );
}

export default HomePage;
