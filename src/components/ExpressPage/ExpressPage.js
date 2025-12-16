import React from 'react';

const ExpressPage = ({ onButtonClick, onBack }) => {
  const expressServices = [
    { icon: '🦠', name: 'Качественный анализ на антитела к sars-coy-2 (экспресс-тест) мазок из носовой полости', price: '350 руб' },
    { icon: '🤒', name: 'Качественный анализ на антитела к вирусу гриппа а и в (экспресс тест) мазок из ротовой полости', price: '350 руб' },
    { icon: '🍬', name: 'Исследование уровня глюкозы в капиллярной крови (система aquchek) экспресс', price: '350 руб' },
    { icon: '📊', name: 'Исследование уровня холестерина в капиллярной крови (система aquchek) экспресс', price: '350 руб' },
    { icon: '🩸', name: 'Определение уровня гемоглобина в капиллярной крови (система aquchek) экспресс', price: '250 руб' },
    { icon: '🧫', name: 'Бактериологическое исследование отделяемого из зева на стрептококк группы а (streptococcus gr.a)', price: '350 руб' },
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
          <div className="logo-icon">⚡</div>
          <h1>Экспресс тестирование</h1>
        </div>
        
        <div className="user-greeting">
          <p>Быстрые анализы с мгновенными результатами</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Экспресс тестирование</h2>
          <p className="subtitle">Выберите тип экспресс-анализа</p>
        </div>

        <div className="buttons-grid">
          {expressServices.map((service, index) => (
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
        <p>Мгновенные результаты • Высокая точность</p>
        <p className="footer-info">Результаты готовы в течение 15-30 минут</p>
      </footer>
    </>
  );
};

export default ExpressPage;