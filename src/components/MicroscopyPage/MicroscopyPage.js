import React from 'react';

const MicroscopyPage = ({ onButtonClick, onBack }) => {
  const microscopyServices = [
    { icon: '💅', name: 'Мазок из области ногтевой пластины на грибы рода кандида', price: '650 руб' },
    { icon: '🦠', name: 'Мазок с поверхности кожи на грибы рода кандида', price: '500 руб' },
    { icon: '👩', name: 'Микроскопическое исследование волос на дерматомицеты', price: '620 руб' },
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
      {/* Шапка раздела Микроскопических исследований */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🔬</div>
          <h1>Микроскопические исследования</h1>
        </div>
        
        <div className="user-greeting">
          <p>Исследования на патогенные грибы</p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>Микроскопическое исследование патогенные грибы рода</h2>
          <p className="subtitle">Выберите тип исследования</p>
        </div>

        {/* Сетка кнопок микроскопических услуг */}
        <div className="buttons-grid">
          {microscopyServices.map((service, index) => (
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
        <p>Точная диагностика грибковых заболеваний</p>
        <p className="footer-info">Результаты готовы в течение 2-3 рабочих дней</p>
      </footer>
    </>
  );
};

export default MicroscopyPage;