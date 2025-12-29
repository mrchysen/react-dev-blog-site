export default function FeedbackForm() {
  return (
    <section className="mb-1">
      <h2 className="text-center mb-4">❓ Форма обратной связи</h2>
      <form id="feedback-form" action="api/feedback" method="POST" className="mx-auto" style={{maxWidth: '600px'}}>
        <div className="mb-3">
          <label htmlFor="question" className="form-label">Ваш вопрос:</label>
          <textarea className="form-control" id="question" name="question" rows="5" required></textarea>
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Ваша почта:</label>
          <input type="email" className="form-control" id="email" name="email" placeholder="example@mail.com" required />
        </div>
        <div className="text-center">
          <button type="submit" className="btn btn-success px-4">Отправить</button>
        </div>
      </form>
    </section>
  );
}