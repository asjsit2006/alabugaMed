import React from 'react';
import { useTranslation } from 'react-i18next';

const InfectionControlPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const infectionServices = [
    { name: t('infectionControlPage.services.bloodAnalysis'), price: t('infectionControlPage.prices.bloodAnalysis') },
    { name: t('infectionControlPage.services.urineAnalysis'), price: t('infectionControlPage.prices.urineAnalysis') },
    { name: t('infectionControlPage.services.cholesterol'), price: t('infectionControlPage.prices.cholesterol') },
    { name: t('infectionControlPage.services.glucose'), price: t('infectionControlPage.prices.glucose') },
    { name: t('infectionControlPage.services.creatinine'), price: t('infectionControlPage.prices.creatinine') },
    { name: t('infectionControlPage.services.uricAcid'), price: t('infectionControlPage.prices.uricAcid') },
    { name: t('infectionControlPage.services.ast'), price: t('infectionControlPage.prices.ast') },
    { name: t('infectionControlPage.services.alt'), price: t('infectionControlPage.prices.alt') },
    { name: t('infectionControlPage.services.amylase1'), price: t('infectionControlPage.prices.amylase1') },
    { name: t('infectionControlPage.services.alkalinePhosphatase'), price: t('infectionControlPage.prices.alkalinePhosphatase') },
    { name: t('infectionControlPage.services.bilirubin'), price: t('infectionControlPage.prices.bilirubin') },
    { name: t('infectionControlPage.services.albumin'), price: t('infectionControlPage.prices.albumin') },
    { name: t('infectionControlPage.services.amylase2'), price: t('infectionControlPage.prices.amylase2') },
    { name: t('infectionControlPage.services.covidTest'), price: t('infectionControlPage.prices.covidTest') },
    { name: t('infectionControlPage.services.fluTest'), price: t('infectionControlPage.prices.fluTest') },
    { name: t('infectionControlPage.services.strepTest'), price: t('infectionControlPage.prices.strepTest') },
    { name: t('infectionControlPage.services.bloodGroup'), price: t('infectionControlPage.prices.bloodGroup') },
    { name: t('infectionControlPage.services.total'), price: t('infectionControlPage.prices.total'), isTotal: true },
    { name: t('infectionControlPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice, isTotal) => {
    if (serviceName === t('infectionControlPage.services.back')) {
      onBack();
    } else if (!isTotal) {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🦠</div>
          <h1>{t('infectionControlPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('infectionControlPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('infectionControlPage.welcome')}</h2>
          <p className="subtitle">{t('infectionControlPage.description')}</p>
        </div>

        <div className="buttons-grid">
          {infectionServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('infectionControlPage.services.back') ? 'back-btn' : ''} ${service.isTotal ? 'total-btn' : ''}`}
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
        <p>{t('infectionControlPage.footer.main')}</p>
        <p className="footer-info">{t('infectionControlPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default InfectionControlPage;