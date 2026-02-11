import React from 'react';
import { useTranslation } from 'react-i18next';

const FemaleHealthPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const femaleHealthServices = [
    { name: t('femaleHealthPage.services.bloodAnalysis'), price: t('femaleHealthPage.prices.bloodAnalysis') },
    { name: t('femaleHealthPage.services.urineAnalysis'), price: t('femaleHealthPage.prices.urineAnalysis') },
    { name: t('femaleHealthPage.services.cholesterol'), price: t('femaleHealthPage.prices.cholesterol') },
    { name: t('femaleHealthPage.services.glucose'), price: t('femaleHealthPage.prices.glucose') },
    { name: t('femaleHealthPage.services.creatinine'), price: t('femaleHealthPage.prices.creatinine') },
    { name: t('femaleHealthPage.services.uricAcid'), price: t('femaleHealthPage.prices.uricAcid') },
    { name: t('femaleHealthPage.services.ast'), price: t('femaleHealthPage.prices.ast') },
    { name: t('femaleHealthPage.services.alt'), price: t('femaleHealthPage.prices.alt') },
    { name: t('femaleHealthPage.services.amylase1'), price: t('femaleHealthPage.prices.amylase1') },
    { name: t('femaleHealthPage.services.alkalinePhosphatase'), price: t('femaleHealthPage.prices.alkalinePhosphatase') },
    { name: t('femaleHealthPage.services.bilirubin'), price: t('femaleHealthPage.prices.bilirubin') },
    { name: t('femaleHealthPage.services.albumin'), price: t('femaleHealthPage.prices.albumin') },
    { name: t('femaleHealthPage.services.amylase2'), price: t('femaleHealthPage.prices.amylase2') },
    { name: t('femaleHealthPage.services.microscopy'), price: t('femaleHealthPage.prices.microscopy') },
    { name: t('femaleHealthPage.services.cytology'), price: t('femaleHealthPage.prices.cytology') },
    { name: t('femaleHealthPage.services.bloodGroup'), price: t('femaleHealthPage.prices.bloodGroup') },
    { name: t('femaleHealthPage.services.total'), price: t('femaleHealthPage.prices.total'), isTotal: true },
    { name: t('femaleHealthPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice, isTotal) => {
    if (serviceName === t('femaleHealthPage.services.back')) {
      onBack();
    } else if (!isTotal) {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">👩</div>
          <h1>{t('femaleHealthPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('femaleHealthPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('femaleHealthPage.welcome')}</h2>
          <p className="subtitle">{t('femaleHealthPage.description')}</p>
        </div>

        <div className="buttons-grid">
          {femaleHealthServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('femaleHealthPage.services.back') ? 'back-btn' : ''} ${service.isTotal ? 'total-btn' : ''}`}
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
        <p>{t('femaleHealthPage.footer.main')}</p>
        <p className="footer-info">{t('femaleHealthPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default FemaleHealthPage;