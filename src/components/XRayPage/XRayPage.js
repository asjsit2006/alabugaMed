import React from 'react';

const XRayPage = ({ onButtonClick, onBack }) => {
  const xrayServices = [
    { icon: '👂', name: 'Рентген височной кости', price: '750 руб' },
    { icon: '🦴', name: 'Рентген костей носа', price: '700 руб' },
    { icon: '💀', name: 'Рентген черепа', price: '800 руб' },
    { icon: '🫁', name: 'Рентген легких', price: '800 руб' },
    { icon: '📋', name: 'Флюорография', price: '450 руб' },
    { icon: '🔍', name: 'Рентген брюшной полости', price: '750 руб' },
    { icon: '🦵', name: 'Рентген бедра/голени', price: '600 руб' },
    { icon: '📏', name: 'Рентген грудного отдела позвоночника', price: '600 руб' },
    { icon: '👣', name: 'Рентген стопы', price: '900 руб' },
    { icon: '🦾', name: 'Рентген сустава', price: '650 руб' },
    { icon: '📐', name: 'Рентген шейного отдела позвоночника', price: '650 руб' },
    { icon: '🔗', name: 'Рентген ключицы', price: '600 руб' },
    { icon: '🔄', name: 'Рентген костей таза', price: '700 руб' },
    { icon: '🪽', name: 'Рентген лопатки', price: '600 руб' },
    { icon: '💪', name: 'Рентген плеча/предплечья', price: '600 руб' },
    { icon: '📊', name: 'Рентген поясничного отдела позвоночника', price: '600 руб' },
    { icon: '👩', name: 'Маммография', price: '750 руб' },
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
      {/* Шапка раздела Рентгена */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">📷</div>
          <h1>Рентген/ММГ</h1>
        </div>
        
        <div className="user-greeting">
          <p>Классическая рентгенография и маммография</p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>Рентгенологические исследования</h2>
          <p className="subtitle">Выберите тип исследования</p>
        </div>

        {/* Сетка кнопок рентген услуг */}
        <div className="buttons-grid">
          {xrayServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : 'xray-service-btn'}`}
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
        <p>Быстрая диагностика • Доступные цены</p>
        <p className="footer-info">Результаты готовы в течение 30 минут</p>
      </footer>
    </>
  );
};

export default XRayPage;