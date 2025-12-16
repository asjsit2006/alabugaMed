import React from 'react';

const FunctionalPage = ({ onButtonClick, onBack }) => {
  const functionalServices = [
    { icon: '📈', name: 'Регистрация электрокардиограммы', price: '450 руб' },
    { icon: '📊', name: 'Холтеровское мониторирование сердечного ритма', price: '2300 руб' },
    { icon: '🩺', name: 'Холтеровское мониторирование артериального давления', price: '2400 руб' },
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
          <h1>Функциональная диагностика</h1>
        </div>
        
        <div className="user-greeting">
          <p>Исследования функций сердечно-сосудистой системы</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Функциональная диагностика</h2>
          <p className="subtitle">Выберите тип функционального исследования</p>
        </div>

        <div className="buttons-grid">
          {functionalServices.map((service, index) => (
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
        <p>Точная диагностика функций организма</p>
        <p className="footer-info">Современное оборудование для точных результатов</p>
      </footer>
    </>
  );
};

export default FunctionalPage;