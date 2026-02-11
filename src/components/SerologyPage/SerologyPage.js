import React from 'react';
import { useTranslation } from 'react-i18next';

const SerologyPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const serologyServices = [
    { icon: '🧫', name: t('serologyPage.services.syphilis'), price: t('serologyPage.prices.syphilis') },
    { icon: '⬅️', name: t('serologyPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('serologyPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🧫</div>
          <h1>{t('serologyPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('serologyPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('serologyPage.welcome')}</h2>
          <p className="subtitle">{t('serologyPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {serologyServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('serologyPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('serologyPage.footer.main')}</p>
        <p className="footer-info">{t('serologyPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default SerologyPage;