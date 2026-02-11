import React from 'react';
import { useTranslation } from 'react-i18next';

const MaleHealthPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const maleHealthServices = [
    { name: t('maleHealthPage.services.bloodAnalysis'), price: t('maleHealthPage.prices.bloodAnalysis') },
    { name: t('maleHealthPage.services.urineAnalysis'), price: t('maleHealthPage.prices.urineAnalysis') },
    { name: t('maleHealthPage.services.cholesterol'), price: t('maleHealthPage.prices.cholesterol') },
    { name: t('maleHealthPage.services.glucose'), price: t('maleHealthPage.prices.glucose') },
    { name: t('maleHealthPage.services.creatinine'), price: t('maleHealthPage.prices.creatinine') },
    { name: t('maleHealthPage.services.uricAcid'), price: t('maleHealthPage.prices.uricAcid') },
    { name: t('maleHealthPage.services.ast'), price: t('maleHealthPage.prices.ast') },
    { name: t('maleHealthPage.services.alt'), price: t('maleHealthPage.prices.alt') },
    { name: t('maleHealthPage.services.amylase1'), price: t('maleHealthPage.prices.amylase1') },
    { name: t('maleHealthPage.services.alkalinePhosphatase'), price: t('maleHealthPage.prices.alkalinePhosphatase') },
    { name: t('maleHealthPage.services.bilirubin'), price: t('maleHealthPage.prices.bilirubin') },
    { name: t('maleHealthPage.services.albumin'), price: t('maleHealthPage.prices.albumin') },
    { name: t('maleHealthPage.services.amylase2'), price: t('maleHealthPage.prices.amylase2') },
    { name: t('maleHealthPage.services.microscopy'), price: t('maleHealthPage.prices.microscopy') },
    { name: t('maleHealthPage.services.bloodGroup'), price: t('maleHealthPage.prices.bloodGroup') },
    { name: t('maleHealthPage.services.total'), price: t('maleHealthPage.prices.total'), isTotal: true },
    { name: t('maleHealthPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice, isTotal) => {
    if (serviceName === t('maleHealthPage.services.back')) {
      onBack();
    } else if (!isTotal) {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">👨</div>
          <h1>{t('maleHealthPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('maleHealthPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('maleHealthPage.welcome')}</h2>
          <p className="subtitle">{t('maleHealthPage.description')}</p>
        </div>

        <div className="buttons-grid">
          {maleHealthServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('maleHealthPage.services.back') ? 'back-btn' : ''} ${service.isTotal ? 'total-btn' : ''}`}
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
        <p>{t('maleHealthPage.footer.main')}</p>
        <p className="footer-info">{t('maleHealthPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default MaleHealthPage;