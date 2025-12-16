import React from 'react';

const PhototherapyPage = ({ onButtonClick, onBack }) => {
  const phototherapyServices = [
    { name: 'Лицо (60 минут)', price: '12000 руб' },
    { name: 'Нос (20 минут)', price: '6000 руб' },
    { name: 'Щеки (20 минут)', price: '7000 руб' },
    { name: 'Подбородок (20 минут)', price: '4000 руб' },
    { name: 'Шея (20 минут)', price: '7000 руб' },
    { name: 'Декольте (60 минут)', price: '12000 руб' },
    { name: 'Лоб (15 минут)', price: '4500 руб' },
    { name: 'Кисти рук (15 минут)', price: '7000 руб' },
    { name: 'Руки до локтей (60 минут)', price: '12000 руб' },
    { name: 'Руки выше локтя (60 минут)', price: '13000 руб' },
    { name: 'Лицо+шея (60 минут)', price: '17000 руб' },
    { name: 'Шея+декольте (60 минут)', price: '15000 руб' },
    { name: 'Лицо+шея+декольте (90 минут)', price: '27000 руб' },
    { name: 'Лицо+шея+декольте+кисти рук (120 минут)', price: '30000 руб' },
    { name: 'Спина 1/2 (120 минут)', price: '20000 руб' },
    { name: 'Зона 1-3 см² (15 минут)', price: '2500 руб' },
    { name: 'Зона 3-5 см² (15 минут)', price: '3500 руб' },
    { name: '1 вспышка (15 минут)', price: '800 руб' },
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
          <div className="logo-icon">💡</div>
          <h1>Фототерапия</h1>
        </div>
        
        <div className="user-greeting">
          <p>Современная технология омоложения кожи</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Фототерапия</h2>
          <p className="subtitle">Световая терапия для омоложения кожи</p>
          <p className="description">Современная технология основанная на использовании светового потока высокой интенсивности, воздействие на кожу лазером, с целью активации синтеза коллагена и ускорения процессов обновления клеток.</p>
        </div>

        <div className="buttons-grid">
          {phototherapyServices.map((service, index) => (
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
        <p>Омоложение кожи • Устранение пигментации • Улучшение цвета лица</p>
        <p className="footer-info">Процедуры проводятся сертифицированными косметологами</p>
      </footer>
    </>
  );
};

export default PhototherapyPage;