import React from 'react';

const CoagulationPage = ({ onButtonClick, onBack }) => {
  const coagulationServices = [
    { icon: '🩸', name: 'Протромбиновый тест (ПВ,ПО,МНО, % Квику)', price: '330 руб' },
    { icon: '⏱️', name: 'АЧТВ/АПТВ (время, отношение)', price: '290 руб' },
    { icon: '🕒', name: 'Тромбиновое время (время, отношение)', price: '330 руб' },
    { icon: '📊', name: 'Концентрация фибриногена по Клауссу (в г/л)', price: '300 руб' },
    { icon: '🔬', name: 'Определение основных групп по системе АВО', price: '650 руб' },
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
          <div className="logo-icon">🩸</div>
          <h1>Исследования свертываемости крови</h1>
        </div>
        
        <div className="user-greeting">
          <p>Коагулология и изосерология</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Исследование свертываемости крови. Изосерология</h2>
          <p className="subtitle">Выберите тип исследования</p>
        </div>

        <div className="buttons-grid">
          {coagulationServices.map((service, index) => (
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
        <p>Точная диагностика системы гемостаза</p>
        <p className="footer-info">Результаты готовы в течение 1 рабочего дня</p>
      </footer>
    </>
  );
};

export default CoagulationPage;