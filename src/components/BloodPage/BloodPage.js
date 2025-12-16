import React from 'react';

const BloodPage = ({ onButtonClick, onBack }) => {
  const bloodServices = [
    { icon: '💉', name: 'Клинический анализ крови с лейкоцитарной формулой и СОЭ (с микроскопией мазка крови при выявлении патологических изменений) (венозная кровь)', price: '750 руб' },
    { icon: '🔬', name: 'Клинический анализ крови с лейкоцитарной формулой и СОЭ с обязательной микроскопией мазка крови 5 DIFF Mindray 6800', price: '590 руб' },
    { icon: '📊', name: 'Общий анализ крови без лейкоцитарной формулы (венозная кровь)', price: '340 руб' },
    { icon: '📈', name: 'Клинический анализ крови расширенный с лейкоцитарной формулой и ретикулоцитами (только венозная кровь)', price: '650 руб' },
    { icon: '🩸', name: 'Клинический анализ крови с лейкоцитарной формулой (венозная кровь)', price: '400 руб' },
    { icon: '⏱️', name: 'СОЭ по Панченкову (венозная кровь)', price: '150 руб' },
    { icon: '⚡', name: 'СОЭ автоматический анализ (венозная кровь)', price: '300 руб' },
    { icon: '🔍', name: 'Ретикулоциты (венозная кровь) 5 DIFF Mindray 6800', price: '350 руб' },
    { icon: '📋', name: 'Определение процентного содержания мононуклеаров в крови (вен. кровь) (назначать вместе с «ОАК»)', price: '510 руб' },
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
          <div className="logo-icon">💉</div>
          <h1>Клинические исследования крови</h1>
        </div>
        
        <div className="user-greeting">
          <p>Комплексные анализы крови</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Клинические исследования крови</h2>
          <p className="subtitle">Выберите тип анализа крови</p>
        </div>

        <div className="buttons-grid">
          {bloodServices.map((service, index) => (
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
        <p>Точная диагностика состояния крови</p>
        <p className="footer-info">Результаты готовы в течение 1 рабочего дня</p>
      </footer>
    </>
  );
};

export default BloodPage;