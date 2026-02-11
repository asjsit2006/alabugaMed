import React from 'react';
import { useTranslation } from 'react-i18next';

const CoagulationPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const coagulationServices = [
    { icon: '🩸', name: t('coagulationPage.services.prothrombin'), price: t('coagulationPage.prices.prothrombin') },
    { icon: '⏱️', name: t('coagulationPage.services.aptt'), price: t('coagulationPage.prices.aptt') },
    { icon: '🕒', name: t('coagulationPage.services.thrombinTime'), price: t('coagulationPage.prices.thrombinTime') },
    { icon: '📊', name: t('coagulationPage.services.fibrinogen'), price: t('coagulationPage.prices.fibrinogen') },
    { icon: '🔬', name: t('coagulationPage.services.bloodGroup'), price: t('coagulationPage.prices.bloodGroup') },
    { icon: '⬅️', name: t('coagulationPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('coagulationPage.services.back')) {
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
          <h1>{t('coagulationPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('coagulationPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('coagulationPage.welcome')}</h2>
          <p className="subtitle">{t('coagulationPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {coagulationServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('coagulationPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('coagulationPage.footer.main')}</p>
        <p className="footer-info">{t('coagulationPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default CoagulationPage;