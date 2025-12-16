import React from 'react';

const CosmetologyPage = ({ onButtonClick, onBack, onOpenRemoval, onOpenPhototherapy, onOpenVesselRemoval, onOpenSkinResurfacing }) => {
  const cosmetologyServices = [
    { icon: '🔬', name: 'Удаление новообразований', price: '' },
    { icon: '💡', name: 'Фототерапия', price: '' },
    { icon: '🩸', name: 'Удаление сосудов, куперозов, розацея', price: '' },
    { icon: '✨', name: 'Фракционная шлифовка кожи', price: '' },
    { icon: '⬅️', name: 'Назад', price: '' }
  ];

  const handleServiceClick = (serviceName) => {
    if (serviceName === 'Назад') {
      onBack();
    } else if (serviceName === 'Удаление новообразований') {
      onOpenRemoval();
    } else if (serviceName === 'Фототерапия') {
      onOpenPhototherapy();
    } else if (serviceName === 'Удаление сосудов, куперозов, розацея') {
      onOpenVesselRemoval();
    } else if (serviceName === 'Фракционная шлифовка кожи') {
      onOpenSkinResurfacing();
    } else {
      onButtonClick(serviceName);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">💄</div>
          <h1>Косметология</h1>
        </div>
        
        <div className="user-greeting">
          <p>Современные косметологические процедуры</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Косметология</h2>
          <p className="subtitle">Выберите косметологическую процедуру</p>
        </div>

        <div className="buttons-grid">
          {cosmetologyServices.map((service, index) => (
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
        <p>Современное оборудование • Квалифицированные специалисты</p>
        <p className="footer-info">Процедуры проводятся сертифицированными косметологами</p>
      </footer>
    </>
  );
};

export default CosmetologyPage;