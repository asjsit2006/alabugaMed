import React from 'react';
import { useTranslation } from 'react-i18next';

const BloodPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const bloodServices = [
    { icon: '💉', name: t('bloodPage.services.clinicalExtended'), price: t('bloodPage.prices.clinicalExtended') },
    { icon: '🔬', name: t('bloodPage.services.clinicalMicroscopy'), price: t('bloodPage.prices.clinicalMicroscopy') },
    { icon: '📊', name: t('bloodPage.services.generalNoFormula'), price: t('bloodPage.prices.generalNoFormula') },
    { icon: '📈', name: t('bloodPage.services.clinicalExpanded'), price: t('bloodPage.prices.clinicalExpanded') },
    { icon: '🩸', name: t('bloodPage.services.clinicalWithFormula'), price: t('bloodPage.prices.clinicalWithFormula') },
    { icon: '⏱️', name: t('bloodPage.services.esrPanchenkov'), price: t('bloodPage.prices.esrPanchenkov') },
    { icon: '⚡', name: t('bloodPage.services.esrAutomatic'), price: t('bloodPage.prices.esrAutomatic') },
    { icon: '🔍', name: t('bloodPage.services.reticulocytes'), price: t('bloodPage.prices.reticulocytes') },
    { icon: '📋', name: t('bloodPage.services.mononuclears'), price: t('bloodPage.prices.mononuclears') },
    { icon: '⬅️', name: t('bloodPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('bloodPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">💉</div>
          <h1>{t('bloodPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('bloodPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('bloodPage.welcome')}</h2>
          <p className="subtitle">{t('bloodPage.chooseAnalysis')}</p>
        </div>

        <div className="buttons-grid">
          {bloodServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('bloodPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('bloodPage.footer.main')}</p>
        <p className="footer-info">{t('bloodPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default BloodPage;