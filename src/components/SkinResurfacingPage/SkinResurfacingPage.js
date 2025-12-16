import React from 'react';

const SkinResurfacingPage = ({ onButtonClick, onBack }) => {
  const resurfacingServices = [
    { name: 'Лицо (60 минут)', price: '12000 руб' },
    { name: 'Лицо+шея (60 минут)', price: '17000 руб' },
    { name: 'Лицо+шея+декольте (90 минут)', price: '27000 руб' },
    { name: 'Лицо+шея+декольте+кисти рук (120 минут)', price: '30000 руб' },
    { name: 'Декольте (90 минут)', price: '12000 руб' },
    { name: 'Кисти рук (60 минут)', price: '7000 руб' },
    { name: 'Периорбитальная область (40 минут)', price: '7000 руб' },
    { name: 'Спина 1/2 (120 минут)', price: '20000 руб' },
    { name: 'Лоб (40 минут)', price: '5000 руб' },
    { name: 'Нос (40 минут)', price: '3000 руб' },
    { name: 'Подбородок (40 минут)', price: '3000 руб' },
    { name: 'Шея (40 минут)', price: '7000 руб' },
    { name: 'Щеки (40 минут)', price: '6000 руб' },
    { name: 'Интимная зона (40 минут)', price: '9000 руб' },
    { name: 'Руки до локтя (90 минут)', price: '12000 руб' },
    { name: 'Руки выше локтя (90 минут)', price: '14000 руб' },
    { name: 'Зона 1-3 см² (30 минут)', price: '2500 руб' },
    { name: 'Зона 3-5 см² (30 минут)', price: '3500 руб' },
    { name: 'Губы (30 минут)', price: '4000 руб' },
    { name: 'Назад', price: '' }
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
          <div className="logo-icon">✨</div>
          <h1>Фракционная шлифовка кожи</h1>
        </div>
        
        <div className="user-greeting">
          <p>Неабляционная лазерная шлифовка</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Фракционная шлифовка кожи</h2>
          <p className="subtitle">Неабляционная лазерная шлифовка</p>
          <p className="description">Процедура назначается для профилактики и коррекции первых признаков фото и хроно старения, а также коррекции рубцовых изменений кожи. Технология заключается в воздействии на кожу лазерными микролучами на глубину эпидермиса и дермы.</p>
        </div>

        <div className="buttons-grid">
          {resurfacingServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price)}
            >
              <div className="service-info-full">
                <span className="service-name-full">{service.name}</span>
                {service.price && <span className="service-price">{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Омоложение • Устранение рубцов • Улучшение текстуры кожи</p>
        <p className="footer-info">Процедуры проводятся сертифицированными косметологами</p>
      </footer>
    </>
  );
};

export default SkinResurfacingPage;