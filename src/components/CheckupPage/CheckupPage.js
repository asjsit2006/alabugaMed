import React from 'react';

const CheckupPage = ({ onButtonClick, onBack, onOpenMaleHealth, onOpenFemaleHealth, onOpenCardioPrevention, onOpenInfectionControl }) => {
  const checkupServices = [
    { icon: '👨', name: 'Мужское здоровье', price: '' },
    { icon: '👩', name: 'Женское здоровье', price: '' },
    { icon: '❤️', name: 'Профилактика СС заболеваний', price: '' },
    { icon: '🦠', name: 'Инфекционный контроль', price: '' },
    { icon: '⬅️', name: 'Назад', price: '' }
  ];

  const handleServiceClick = (serviceName) => {
    if (serviceName === 'Назад') {
      onBack();
    } else if (serviceName === 'Мужское здоровье') {
      onOpenMaleHealth();
    } else if (serviceName === 'Женское здоровье') {
      onOpenFemaleHealth();
    } else if (serviceName === 'Профилактика СС заболеваний') {
      onOpenCardioPrevention();
    } else if (serviceName === 'Инфекционный контроль') {
      onOpenInfectionControl();
    } else {
      onButtonClick(serviceName);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🔍</div>
          <h1>Check-up программы</h1>
        </div>
        
        <div className="user-greeting">
          <p>Комплексные программы обследования</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Check-up программы</h2>
          <p className="subtitle">Выберите программу комплексного обследования</p>
        </div>

        <div className="buttons-grid">
          {checkupServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name)}
            >
              <span className="btn-icon">{service.icon}</span>
              <div className="service-info">
                <span className="service-name">{service.name}</span>
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Комплексное обследование • Индивидуальный подход</p>
        <p className="footer-info">Программы разработаны с учетом возрастных и гендерных особенностей</p>
      </footer>
    </>
  );
};

export default CheckupPage;