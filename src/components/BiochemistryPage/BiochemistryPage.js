import React from 'react';

const BiochemistryPage = ({ onButtonClick, onBack }) => {
  const biochemistryServices = [
    { icon: '🧪', name: 'Креатинин (венозная кровь)', price: '230 руб' },
    { icon: '📊', name: 'Мочевая кислота (венозная кровь)', price: '240 руб' },
    { icon: '🔬', name: 'Мочевина (венозная кровь)', price: '220 руб' },
    { icon: '📈', name: 'Общий белок (венозная кровь)', price: '210 руб' },
    { icon: '🩺', name: 'Ревматоидный фактор', price: '340 руб' },
    { icon: '🔍', name: 'С-реактивный белок', price: '360 руб' },
    { icon: '📋', name: 'Триглицериды (венозная кровь)', price: '240 руб' },
    { icon: '💊', name: 'Холестерин общий (венозная кровь)', price: '220 руб' },
    { icon: '📉', name: 'Холестерин-ЛПВП (венозная кровь)', price: '360 руб' },
    { icon: '📊', name: 'Холестерин-ЛПНП (венозная кровь)', price: '360 руб' },
    { icon: '🍬', name: 'Глюкоза (венозная кровь)', price: '190 руб' },
    { icon: '⏱️', name: 'Глюкозотолерантный тест (0-120)', price: '460 руб' },
    { icon: '🕒', name: 'Глюкозотолерантный тест (0-60-120)', price: '390 руб' },
    { icon: '🔬', name: 'Аспартатаминотрансфераза (АСТ) (венозная кровь)', price: '230 руб' },
    { icon: '📈', name: 'Аланинаминотрансфераза (АЛТ) (венозная кровь)', price: '250 руб' },
    { icon: '🧫', name: 'Амилаза (венозная кровь)', price: '240 руб' },
    { icon: '⚡', name: 'Гамма-ГТ (венозная кровь)', price: '220 руб' },
    { icon: '📏', name: 'Фосфатаза щелочная (венозная кровь)', price: '220 руб' },
    { icon: '🟡', name: 'Билирубин непрямой (Билирубин прямой, Билирубин общий) (венозная кровь)', price: '250 руб' },
    { icon: '🟨', name: 'Билирубин общий (венозная кровь)', price: '200 руб' },
    { icon: '🟠', name: 'Билирубин прямой (венозная кровь)', price: '200 руб' },
    { icon: '⬅️', name: 'Назад', price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === 'Назад') {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">📊</div>
          <h1>Биохимические исследования</h1>
        </div>
        
        <div className="user-greeting">
          <p>Комплексные биохимические анализы крови</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Биохимические исследования крови</h2>
          <p className="subtitle">Выберите тип биохимического анализа</p>
        </div>

        <div className="buttons-grid">
          {biochemistryServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price)}
            >
              <span className="btn-icon">{service.icon}</span>
              <div className="service-info">
                <span className="service-name">{service.name}</span>
                {service.price && <span className="service-price">{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Точная диагностика биохимических показателей</p>
        <p className="footer-info">Результаты готовы в течение 1 рабочего дня</p>
      </footer>
    </>
  );
};

export default BiochemistryPage;