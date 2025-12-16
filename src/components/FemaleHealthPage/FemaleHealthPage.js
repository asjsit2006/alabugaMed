import React from 'react';

const FemaleHealthPage = ({ onButtonClick, onBack }) => {
  const femaleHealthServices = [
    { name: '1. Клинический анализ крови с лейкоцитарной формулой и СОЭ (с микроскопией мазка крови при выявлении патологических изменений) (венозная кровь)', price: '530 руб' },
    { name: '2. Общий анализ мочи скрининг (с микроскопией при выявлении патологических изменений)', price: '280 руб' },
    { name: '3. Холестерин общий (венозная кровь)', price: '220 руб' },
    { name: '4. Глюкоза (венозная кровь)', price: '190 руб' },
    { name: '5. Креатинин (венозная кровь)', price: '230 руб' },
    { name: '6. Мочевая кислота (венозная кровь)', price: '240 руб' },
    { name: '7. Аспартатаминотрансфераза (АСТ) (венозная кровь)', price: '220 руб' },
    { name: '8. Аланинаминотоансфераза (АСТ) (венозная кровь)', price: '250 руб' },
    { name: '9. Амилаза (венозная кровь)', price: '240 руб' },
    { name: '10. Фосфатаза щелочная (венозная кровь)', price: '220 руб' },
    { name: '11. Билирубин общий (венозная кровь)', price: '200 руб' },
    { name: '12. Альбумин (венозная кровь)', price: '240 руб' },
    { name: '13. Амилаза (венозная кровь)', price: '240 руб' },
    { name: '14. Микроскопическое исследование отделяемого мочеполовых органов женщин (микрофлора), 3 локализации', price: '520 руб' },
    { name: '15. Цитологическое исследование мазков (соскобов) с поверхности шейки матки (по Романовскому)', price: '660 руб' },
    { name: '16. Определение основных групп крови по системе АВО', price: '650 руб' },
    { name: 'ИТОГО:', price: '5140 руб', isTotal: true },
    { name: 'Назад', price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice, isTotal) => {
    if (serviceName === 'Назад') {
      onBack();
    } else if (!isTotal) {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">👩</div>
          <h1>Чек-ап. Женское здоровье</h1>
        </div>
        
        <div className="user-greeting">
          <p>Комплексная программа обследования</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Чек-ап. Женское здоровье</h2>
          <p className="subtitle">Программа включает 16 исследований</p>
        </div>

        <div className="buttons-grid">
          {femaleHealthServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''} ${service.isTotal ? 'total-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price, service.isTotal)}
              disabled={service.isTotal}
            >
              <div className="service-info-full">
                <span className="service-name-full">{service.name}</span>
                {service.price && <span className={`service-price ${service.isTotal ? 'total-price' : ''}`}>{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Полное обследование женского здоровья</p>
        <p className="footer-info">Комплексная диагностика по выгодной цене</p>
      </footer>
    </>
  );
};

export default FemaleHealthPage;