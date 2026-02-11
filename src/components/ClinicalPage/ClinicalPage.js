import React from 'react';
import { useTranslation } from 'react-i18next';

const ClinicalPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const clinicalServices = [
    { icon: '🧪', name: t('clinicalPage.services.urineScreening'), price: t('clinicalPage.prices.urineScreening') },
    { icon: '🔬', name: t('clinicalPage.services.urineGeneral'), price: t('clinicalPage.prices.urineGeneral') },
    { icon: '📊', name: t('clinicalPage.services.amylase'), price: t('clinicalPage.prices.amylase') },
    { icon: '📈', name: t('clinicalPage.services.glucose'), price: t('clinicalPage.prices.glucose') },
    { icon: '🔍', name: t('clinicalPage.services.enterobiosis'), price: t('clinicalPage.prices.enterobiosis') },
    { icon: '⬅️', name: t('clinicalPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('clinicalPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🧪</div>
          <h1>{t('clinicalPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('clinicalPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('clinicalPage.welcome')}</h2>
          <p className="subtitle">{t('clinicalPage.chooseAnalysis')}</p>
        </div>

        <div className="buttons-grid">
          {clinicalServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('clinicalPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('clinicalPage.footer.main')}</p>
        <p className="footer-info">{t('clinicalPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default ClinicalPage;