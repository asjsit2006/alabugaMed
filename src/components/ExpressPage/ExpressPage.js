import React from 'react';
import { useTranslation } from 'react-i18next';

const ExpressPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const expressServices = [
    { icon: '🦠', name: t('expressPage.services.covid'), price: t('expressPage.prices.covid') },
    { icon: '🤒', name: t('expressPage.services.flu'), price: t('expressPage.prices.flu') },
    { icon: '🍬', name: t('expressPage.services.glucose'), price: t('expressPage.prices.glucose') },
    { icon: '📊', name: t('expressPage.services.cholesterol'), price: t('expressPage.prices.cholesterol') },
    { icon: '🩸', name: t('expressPage.services.hemoglobin'), price: t('expressPage.prices.hemoglobin') },
    { icon: '🧫', name: t('expressPage.services.strepThroat'), price: t('expressPage.prices.strepThroat') },
    { icon: '⬅️', name: t('expressPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('expressPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">⚡</div>
          <h1>{t('expressPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('expressPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('expressPage.welcome')}</h2>
          <p className="subtitle">{t('expressPage.chooseAnalysis')}</p>
        </div>

        <div className="buttons-grid">
          {expressServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('expressPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('expressPage.footer.main')}</p>
        <p className="footer-info">{t('expressPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default ExpressPage;