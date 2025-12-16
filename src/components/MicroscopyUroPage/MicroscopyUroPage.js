import React from 'react';

const MicroscopyUroPage = ({ onButtonClick, onBack }) => {
  const microscopyUroServices = [
    { icon: '🔬', name: 'Микроскопическое исследование отделяемого мочеполовых органов женщин (микрофлора, локализации)', price: '520 руб' },
    { icon: '🌸', name: 'Мазок на флору из влагалища', price: '550 руб' },
    { icon: '📋', name: 'Мазок на флору из уретры', price: '480 руб' },
    { icon: '👨', name: 'Мазок на флору из уретры (муж)', price: '500 руб' },
    { icon: '🩺', name: 'Мазок на флору из цервикального канала', price: '570 руб' },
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
      {/* Шапка раздела Микроскопических исследований мочеполовой системы */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🔬</div>
          <h1>Микроскопические исследования</h1>
        </div>
        
        <div className="user-greeting">
          <p>Исследования микрофлоры мочеполовой системы</p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>Микроскопические исследования мочеполовой системы</h2>
          <p className="subtitle">Выберите тип исследования</p>
        </div>

        {/* Сетка кнопок микроскопических услуг */}
        <div className="buttons-grid">
          {microscopyUroServices.map((service, index) => (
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

      {/* Футер */}
      <footer className="footer">
        <p>Точная диагностика микрофлоры мочеполовой системы</p>
        <p className="footer-info">Результаты готовы в течение 1-2 рабочих дней</p>
      </footer>
    </>
  );
};

export default MicroscopyUroPage;