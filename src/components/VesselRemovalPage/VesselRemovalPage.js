import React from 'react';

const VesselRemovalPage = ({ onButtonClick, onBack }) => {
  const vesselServices = [
    { name: 'Лоб', price: '5000 руб' },
    { name: 'Нос, носогубный треугольник (включая крылья носа)', price: '3000 руб' },
    { name: 'Подбородок', price: '3000 руб' },
    { name: 'Шея', price: '7000 руб' },
    { name: 'Щечно-скуловая область', price: '6000 руб' },
    { name: 'Интимная зона', price: '9000 руб' },
    { name: 'Носогубный треугольник, крылья носа и подбородок', price: '7000 руб' },
    { name: 'Декольте', price: '12000 руб' },
    { name: 'Звездчатая Гемангиома', price: '2500 руб' },
    { name: 'Точечная гемангиома/сосуд на лице и теле 1 см²', price: '1500 руб' },
    { name: 'Удаление сосудов на ногах: Выше колен, обе ноги', price: '25000 руб' },
    { name: 'Удаление сосудов на ногах, ниже колен', price: '20000 руб' },
    { name: 'Пойкилодермия сиватта 10 см²', price: '5000 руб' },
    { name: 'Пойкилодермия сиватта 20 см²', price: '9000 руб' },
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
          <div className="logo-icon">🩸</div>
          <h1>Удаление сосудов</h1>
        </div>
        
        <div className="user-greeting">
          <p>Удаление куперозов и розацеа</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Удаление сосудов, куперозов, розацея</h2>
          <p className="subtitle">Эффективное удаление сосудистых образований</p>
        </div>

        <div className="buttons-grid">
          {vesselServices.map((service, index) => (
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
        <p>Безопасное удаление • Современные лазерные технологии</p>
        <p className="footer-info">Процедуры проводятся квалифицированными специалистами</p>
      </footer>
    </>
  );
};

export default VesselRemovalPage;