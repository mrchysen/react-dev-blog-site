export default function ContactInfo() {
  return (
    <section className="mb-2">
      <h2 className="text-center mb-3">📢 Контактная информация</h2>
      <p className="text-center">Вы можете связаться со мной с помощью:</p>
      <div className="row row-gap-4">
        <div className="col-sm-12 col-md-4 border-0">
          <a href="https://vk.com/chysen" className="btn btn-primary fw-bold w-100 align-content-center" style={{height: '64px'}}>VK</a>
        </div>
        <div className="col-sm-12 col-md-4 border-0">
          <a href="https://t.me/chysen" className="btn btn-primary fw-bold w-100 align-content-center" style={{height: '64px'}}>TG</a>
        </div>
        <div className="col-sm-12 col-md-4 border-0">
          <a href="#feedback-form" className="btn btn-primary fw-bold w-100 align-content-center" style={{height: '64px'}}> Форма обратной связи</a>
        </div>
      </div>
    </section>
  );
}