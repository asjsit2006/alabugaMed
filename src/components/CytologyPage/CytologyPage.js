import React from 'react';
import { useTranslation } from 'react-i18next';

const CytologyPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const cytologyServices = [
    { icon: '🔬', name: t('cytologyPage.services.cervical'), price: t('cytologyPage.prices.cervical') },
    { icon: '👃', name: t('cytologyPage.services.nasal'), price: t('cytologyPage.prices.nasal') },
    { icon: '⬅️', name: t('cytologyPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('cytologyPage.services.back')) {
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
          <h1>{t('cytologyPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('cytologyPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('cytologyPage.welcome')}</h2>
          <p className="subtitle">{t('cytologyPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {cytologyServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('cytologyPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('cytologyPage.footer.main')}</p>
        <p className="footer-info">{t('cytologyPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default CytologyPage;