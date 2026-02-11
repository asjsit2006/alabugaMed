import React from 'react';
import { useTranslation } from 'react-i18next';

const MicroscopyPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const microscopyServices = [
    { icon: '💅', name: t('microscopyPage.services.nail'), price: t('microscopyPage.prices.nail') },
    { icon: '🦠', name: t('microscopyPage.services.skin'), price: t('microscopyPage.prices.skin') },
    { icon: '👩', name: t('microscopyPage.services.hair'), price: t('microscopyPage.prices.hair') },
    { icon: '⬅️', name: t('microscopyPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('microscopyPage.services.back')) {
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
          <h1>{t('microscopyPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('microscopyPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('microscopyPage.welcome')}</h2>
          <p className="subtitle">{t('microscopyPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {microscopyServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('microscopyPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('microscopyPage.footer.main')}</p>
        <p className="footer-info">{t('microscopyPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default MicroscopyPage;