import React from 'react';

const CytologyPage = ({ onButtonClick, onBack }) => {
  const cytologyServices = [
    { icon: '🔬', name: 'Цитологическое исследование мазков (соскобов) с поверхности шейки матки (по Романовскому)', price: '660 руб' },
    { icon: '👃', name: 'Риноцитограмма (исследование мазка со слизистой оболочки носа)', price: '580 руб' },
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
          <div className="logo-icon">🔬</div>
          <h1>Цитология</h1>
        </div>
        
        <div className="user-greeting">
          <p>Исследование клеточного состава тканей</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Цитология</h2>
          <p className="subtitle">Выберите тип цитологического исследования</p>
        </div>

        <div className="buttons-grid">
          {cytologyServices.map((service, index) => (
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
        <p>Точная диагностика клеточных изменений</p>
        <p className="footer-info">Результаты готовы в течение 3-5 рабочих дней</p>
      </footer>
    </>
  );
};

export default CytologyPage;