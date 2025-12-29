export default function AboutAuthor() {
  return (
    <section className="mb-2">
      <h2 className="text-center mb-4">✌️ Об авторе</h2>
      <div className="row align-items-center g-4">
        <div className="col-md-4 text-center">
          <img src="/imgs/myphoto.webp" alt="Фото автора" className="img-fluid rounded shadow" />
        </div>
        <div className="col-md-8">
          <p>
            Омельченко Илья Сергеевич — магистрант математического факультета ИМиФИ СФУ (выпуск 2027 года).
            Увлекается разработкой веб-сервисов, игр и приложений на языке C#/.NET.
            В научной работе занимается анализом данных и машинным обучением.
            Бакалаврская дипломная работа посвящена изучению алгоритмов кластеризации и нахождения
            пересечений многоугольников.
          </p>

          <h4 className="mt-3">Хобби:</h4>
          <ul className="list-group list-group-flush">
            <li className="list-group-item">🎲 Настольные/компьютерные игры</li>
            <li className="list-group-item">📖 Самообразование</li>
            <li className="list-group-item">🔊 Изучение английского языка</li>
          </ul>
        </div>
      </div>
    </section>
  );
}