import React from 'react';

const RadiologyPage = ({ onButtonClick, onBack, onOpenCT, onOpenXRay, onOpenMRI }) => {
  const radiologyServices = [
    { icon: '🖥️', name: 'Компьютерная томография/КТ' },
    { icon: '📷', name: 'Рентген/ММГ' },
    { icon: '🔬', name: 'МРТ' },
    { icon: '⬅️', name: 'Назад' }
  ];

  const handleServiceClick = (serviceName) => {
    if (serviceName === 'Назад') {
      onBack();
    } else if (serviceName === 'Компьютерная томография/КТ') {
      onOpenCT();
    } else if (serviceName === 'Рентген/ММГ') {
      onOpenXRay();
    } else if (serviceName === 'МРТ') {
      onOpenMRI();
    } else {
      onButtonClick(serviceName);
    }
  };

  return (
    <>
      {/* Шапка раздела лучевой диагностики */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">📡</div>
          <h1>Лучевая диагностика</h1>
        </div>
        
        <div className="user-greeting">
          <p>Современное диагностическое оборудование</p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>Лучевая диагностика</h2>
          <p className="subtitle">Точная диагностика на современном оборудовании</p>
        </div>

        {/* Сетка кнопок услуг */}
        <div className="buttons-grid">
          {radiologyServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name)}
            >
              <span className="btn-icon">{service.icon}</span>
              <span className="btn-text">{service.name}</span>
            </button>
          ))}
        </div>
      </main>

      {/* Футер */}
      <footer className="footer">
        <p>Высокоточная диагностика • Современное оборудование</p>
        <p className="footer-info">Все исследования проводятся квалифицированными специалистами</p>
      </footer>
    </>
  );
};

export default RadiologyPage;