const FaqPage = ({ onButtonClick, onBack }) => {
  const faqData = [
    {
      question: "Как записаться на прием в AlabugaMed?",
      answer: "Выберите услугу в разделе 'Посмотреть прайс', нажмите 'Выбрать'. Наш администратор свяжется с вами для подтверждения записи."
    },
    {
      question: "Какие документы нужны для посещения?",
      answer: "Паспорт, полис ОМС/ДМС (при наличии). Для иностранных граждан - паспорт с переводом и миграционная карта."
    },
    {
      question: "Работаете ли вы по страховке?",
      answer: "Да, сотрудничаем с ведущими страховыми компаниями. Уточните у вашего страховщика, входит ли наш центр в сеть клиник."
    },
    {
      question: "Есть ли срочные анализы?",
      answer: "Да, выполняем экспресс-анализы CITO (за 1-2 часа). Доступны основные показатели крови, мочи, COVID-тесты."
    },
    {
      question: "Как получить результаты анализов?",
      answer: "Результаты доступны: 1) в личном кабинете на сайте, 2) по email, 3) в распечатанном виде в регистратуре."
    },
    {
      question: "Проводите ли вы диспансеризацию?",
      answer: "Да, полный комплекс диспансеризации по ОМС и расширенные программы check-up с индивидуальными рекомендациями."
    },
    {
      question: "Можно ли вызвать врача на дом?",
      answer: "Да, терапевт, педиатр, узкие специалисты. Услуга доступна в пределах города. Стоимость от 3000 ₽."
    },
    {
      question: "Есть ли парковка для пациентов?",
      answer: "Да, бесплатная охраняемая парковка на территории центра. Достаточно сказать номер машины на охране."
    },
    {
      question: "Какие методы оплаты принимаете?",
      answer: "Наличные, банковские карты (Visa, MasterCard, Мир), безналичный расчет для юрлиц, оплата через СБП."
    },
    {
      question: "Можно ли получить налоговый вычет?",
      answer: "Да, при оплате медицинских услуг можно получить налоговый вычет 13%. Мы предоставляем все необходимые документы."
    }
  ];

  return (
    <div className="faq-page">
      {/* Заголовок */}
      <div className="faq-header">
        <div className="section-divider">
          <h2>Часто задаваемые вопросы</h2>
          <p className="faq-subtitle">Найдите ответы на популярные вопросы</p>
        </div>
      </div>

      {/* Список вопросов */}
      <div className="faq-list-container">
        <div className="faq-list">
          {faqData.map((item, index) => (
            <div key={index} className="faq-item">
              <div className="faq-question">
                <span className="question-number">{index + 1}.</span>
                <span className="question-text">{item.question}</span>
              </div>
              <div className="faq-answer">
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Кнопка назад внизу */}
      <div className="faq-footer">
        <button className="service-btn back-btn" onClick={onBack}>
          <span className="btn-icon">←</span>
          <span className="btn-text">Вернуться в главное меню</span>
        </button>
      </div>
    </div>
  );
};

export default FaqPage;