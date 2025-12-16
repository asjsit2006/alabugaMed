import React from 'react';

const CardioPreventionPage = ({ onButtonClick, onBack }) => {
  const cardioServices = [
    { name: '1. Клинический анализ крови с лейкоцитарной формулой и СОЭ (с микроскопией мазка крови при выявлении патологических изменений)(венозная кровь)', price: '530 руб' },
    { name: '2. Общий анализ мочи скрининг (с микроскопией при выявлении патологических изменений)', price: '280 руб' },
    { name: '3. Холестерин общий (венозная кровь)', price: '220 руб' },
    { name: '4. Глюкоза (венозная кровь)', price: '190 руб' },
    { name: '5. Креатинин (венозная кровь)', price: '230 руб' },
    { name: '6. Мочевая кислота (венозная кровь)', price: '240 руб' },
    { name: '7. Аспартатаминотрансфераза (АСТ) (венозная кровь)', price: '220 руб' },
    { name: '8. Аланинаминотрансфераза(АСТ) (венозная кровь)', price: '250 руб' },
    { name: '9. Амилаза (венозная кровь)', price: '240 руб' },
    { name: '10. Фосфатаза щелочная (венозная кровь)', price: '220 руб' },
    { name: '11. Билирубин общий (венозная кровь)', price: '200 руб' },
    { name: '12. Альбумин (венозная кровь)', price: '240 руб' },
    { name: '13. Амилаза (венозная кровь)', price: '240 руб' },
    { name: '14. АЧТВ/АПТВ (время, отношение) половых органов мужчин (микрофлора)', price: '290 руб' },
    { name: '15. Определение основных групп крови по системе ABO', price: '650 руб' },
    { name: 'ИТОГО:', price: '4550 руб', isTotal: true },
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
          <div className="logo-icon">❤️</div>
          <h1>Профилактика СС заболеваний</h1>
        </div>
        
        <div className="user-greeting">
          <p>Программа профилактики сердечно-сосудистых заболеваний</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Профилактика СС заболеваний</h2>
          <p className="subtitle">Программа включает 15 исследований</p>
        </div>

        <div className="buttons-grid">
          {cardioServices.map((service, index) => (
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
        <p>Профилактика сердечно-сосудистых заболеваний</p>
        <p className="footer-info">Комплексная диагностика по выгодной цене</p>
      </footer>
    </>
  );
};

export default CardioPreventionPage;