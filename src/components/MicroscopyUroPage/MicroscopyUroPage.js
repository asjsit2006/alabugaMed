import React from 'react';
import { useTranslation } from 'react-i18next';

const MicroscopyUroPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const microscopyUroServices = [
    { icon: '🔬', name: t('microscopyUroPage.services.urogenital'), price: t('microscopyUroPage.prices.urogenital') },
    { icon: '🌸', name: t('microscopyUroPage.services.vaginal'), price: t('microscopyUroPage.prices.vaginal') },
    { icon: '📋', name: t('microscopyUroPage.services.urethra'), price: t('microscopyUroPage.prices.urethra') },
    { icon: '👨', name: t('microscopyUroPage.services.urethraMale'), price: t('microscopyUroPage.prices.urethraMale') },
    { icon: '🩺', name: t('microscopyUroPage.services.cervical'), price: t('microscopyUroPage.prices.cervical') },
    { icon: '⬅️', name: t('microscopyUroPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('microscopyUroPage.services.back')) {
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
          <h1>{t('microscopyUroPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('microscopyUroPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('microscopyUroPage.welcome')}</h2>
          <p className="subtitle">{t('microscopyUroPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {microscopyUroServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('microscopyUroPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('microscopyUroPage.footer.main')}</p>
        <p className="footer-info">{t('microscopyUroPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default MicroscopyUroPage;