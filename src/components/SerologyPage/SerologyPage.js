import React from 'react';

const SerologyPage = ({ onButtonClick, onBack }) => {
  const serologyServices = [
    { icon: '🧫', name: 'RPR исследование на выявление полуколичественным методом сифилиса Treponema pallidum', price: '320 руб' },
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
          <div className="logo-icon">🧫</div>
          <h1>Серологические исследования</h1>
        </div>
        
        <div className="user-greeting">
          <p>Исследования на инфекционные заболевания</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Серологические исследования</h2>
          <p className="subtitle">Выберите тип исследования</p>
        </div>

        <div className="buttons-grid">
          {serologyServices.map((service, index) => (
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
        <p>Точная диагностика инфекционных заболеваний</p>
        <p className="footer-info">Результаты готовы в течение 1-2 рабочих дней</p>
      </footer>
    </>
  );
};

export default SerologyPage;