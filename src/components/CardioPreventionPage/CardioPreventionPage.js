import React from 'react';
import { useTranslation } from 'react-i18next';

const CardioPreventionPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const cardioServices = [
    { name: t('cardioPreventionPage.services.bloodAnalysis'), price: t('cardioPreventionPage.prices.bloodAnalysis') },
    { name: t('cardioPreventionPage.services.urineAnalysis'), price: t('cardioPreventionPage.prices.urineAnalysis') },
    { name: t('cardioPreventionPage.services.cholesterol'), price: t('cardioPreventionPage.prices.cholesterol') },
    { name: t('cardioPreventionPage.services.glucose'), price: t('cardioPreventionPage.prices.glucose') },
    { name: t('cardioPreventionPage.services.creatinine'), price: t('cardioPreventionPage.prices.creatinine') },
    { name: t('cardioPreventionPage.services.uricAcid'), price: t('cardioPreventionPage.prices.uricAcid') },
    { name: t('cardioPreventionPage.services.ast'), price: t('cardioPreventionPage.prices.ast') },
    { name: t('cardioPreventionPage.services.alt'), price: t('cardioPreventionPage.prices.alt') },
    { name: t('cardioPreventionPage.services.amylase1'), price: t('cardioPreventionPage.prices.amylase1') },
    { name: t('cardioPreventionPage.services.alkalinePhosphatase'), price: t('cardioPreventionPage.prices.alkalinePhosphatase') },
    { name: t('cardioPreventionPage.services.bilirubin'), price: t('cardioPreventionPage.prices.bilirubin') },
    { name: t('cardioPreventionPage.services.albumin'), price: t('cardioPreventionPage.prices.albumin') },
    { name: t('cardioPreventionPage.services.amylase2'), price: t('cardioPreventionPage.prices.amylase2') },
    { name: t('cardioPreventionPage.services.aptt'), price: t('cardioPreventionPage.prices.aptt') },
    { name: t('cardioPreventionPage.services.bloodGroup'), price: t('cardioPreventionPage.prices.bloodGroup') },
    { name: t('cardioPreventionPage.services.total'), price: t('cardioPreventionPage.prices.total'), isTotal: true },
    { name: t('cardioPreventionPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice, isTotal) => {
    if (serviceName === t('cardioPreventionPage.services.back')) {
      onBack();
    } else if (!isTotal) {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">❤️</div>
          <h1>{t('cardioPreventionPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('cardioPreventionPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('cardioPreventionPage.welcome')}</h2>
          <p className="subtitle">{t('cardioPreventionPage.description')}</p>
        </div>

        <div className="buttons-grid">
          {cardioServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('cardioPreventionPage.services.back') ? 'back-btn' : ''} ${service.isTotal ? 'total-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price, service.isTotal)}
              disabled={service.isTotal}
            >
              <div className="service-info-full">
                <span className="service-name-full">{service.name}</span>
                {service.price && <span className={`service-price ${service.isTotal ? 'total-price' : ''}`}>{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>{t('cardioPreventionPage.footer.main')}</p>
        <p className="footer-info">{t('cardioPreventionPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default CardioPreventionPage;