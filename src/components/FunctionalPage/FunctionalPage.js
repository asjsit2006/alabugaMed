import React from 'react';
import { useTranslation } from 'react-i18next';

const FunctionalPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const functionalServices = [
    { icon: 'ekg.png', name: t('functionalPage.services.ekg'), price: t('functionalPage.prices.ekg') },
    { icon: 'holter-ekg.png', name: t('functionalPage.services.holterEkg'), price: t('functionalPage.prices.holterEkg') },
    { icon: 'holter-pressure.png', name: t('functionalPage.services.holterPressure'), price: t('functionalPage.prices.holterPressure') },
    { icon: 'back.png', name: t('functionalPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('functionalPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">
            <img src="/icons/functional.png" alt={t('functionalPage.title')} width="40" height="40" />
          </div>
          <h1>{t('functionalPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('functionalPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('functionalPage.welcome')}</h2>
          <p className="subtitle">{t('functionalPage.chooseService')}</p>
        </div>

        <div className="buttons-grid">
          {functionalServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('functionalPage.services.back') ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price)}
            >
              <span className="btn-icon">
                <img 
                  src={`/icons/${service.icon}`} 
                  alt={service.name} 
                  width="30" 
                  height="30" 
                />
              </span>
              <div className="service-info">
                <span className="service-name">{service.name}</span>
                {service.price && <span className="service-price">{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>{t('functionalPage.footer.main')}</p>
        <p className="footer-info">{t('functionalPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default FunctionalPage;