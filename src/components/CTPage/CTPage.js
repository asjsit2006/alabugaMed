import React from 'react';

const CTPage = ({ onButtonClick, onBack }) => {
  const ctServices = [
    { icon: '🧠', name: 'КТ головного мозга', price: '2500 руб' },
    { icon: '🦴', name: 'КТ позвоночника (1 отдел)', price: '2500 руб' },
    { icon: '🫁', name: 'КТ легких', price: '2800 руб' },
    { icon: '🔍', name: 'КТ органов брюшной области', price: '2600 руб' },
    { icon: '💎', name: 'КТ почек и надпочечников', price: '2500 руб' },
    { icon: '🔄', name: 'КТ органов малого таза', price: '2500 руб' },
    { icon: '👃', name: 'КТ придаточных пазух носа', price: '2300 руб' },
    { icon: '🖐️', name: 'КТ верхней конечности', price: '3300 руб' },
    { icon: '🦵', name: 'КТ нижней конечности', price: '3300 руб' },
    { icon: '👂', name: 'КТ височной кости', price: '2600 руб' },
    { icon: '❤️', name: 'КТ брюшной аорты', price: '7200 руб' },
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
      {/* Шапка раздела КТ */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🖥️</div>
          <h1>Компьютерная томография</h1>
        </div>
        
        <div className="user-greeting">
          <p>Современная точная диагностика</p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>КТ исследования</h2>
          <p className="subtitle">Выберите тип исследования</p>
        </div>

        {/* Сетка кнопок КТ услуг */}
        <div className="buttons-grid">
          {ctServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : 'ct-service-btn'}`}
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
        <p>Высокое качество снимков • Быстрая расшифровка</p>
        <p className="footer-info">Запись на исследование по предварительной записи</p>
      </footer>
    </>
  );
};

export default CTPage;