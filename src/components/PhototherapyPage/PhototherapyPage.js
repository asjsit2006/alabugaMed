import React from 'react';
import { useTranslation } from 'react-i18next';

const PhototherapyPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const phototherapyServices = [
    { name: t('phototherapyPage.services.face'), price: t('phototherapyPage.prices.face') },
    { name: t('phototherapyPage.services.nose'), price: t('phototherapyPage.prices.nose') },
    { name: t('phototherapyPage.services.cheeks'), price: t('phototherapyPage.prices.cheeks') },
    { name: t('phototherapyPage.services.chin'), price: t('phototherapyPage.prices.chin') },
    { name: t('phototherapyPage.services.neck'), price: t('phototherapyPage.prices.neck') },
    { name: t('phototherapyPage.services.decollete'), price: t('phototherapyPage.prices.decollete') },
    { name: t('phototherapyPage.services.forehead'), price: t('phototherapyPage.prices.forehead') },
    { name: t('phototherapyPage.services.hands'), price: t('phototherapyPage.prices.hands') },
    { name: t('phototherapyPage.services.elbows'), price: t('phototherapyPage.prices.elbows') },
    { name: t('phototherapyPage.services.armsAbove'), price: t('phototherapyPage.prices.armsAbove') },
    { name: t('phototherapyPage.services.faceNeck'), price: t('phototherapyPage.prices.faceNeck') },
    { name: t('phototherapyPage.services.neckDecollete'), price: t('phototherapyPage.prices.neckDecollete') },
    { name: t('phototherapyPage.services.faceNeckDecollete'), price: t('phototherapyPage.prices.faceNeckDecollete') },
    { name: t('phototherapyPage.services.faceNeckDecolleteHands'), price: t('phototherapyPage.prices.faceNeckDecolleteHands') },
    { name: t('phototherapyPage.services.backHalf'), price: t('phototherapyPage.prices.backHalf') },
    { name: t('phototherapyPage.services.area1'), price: t('phototherapyPage.prices.area1') },
    { name: t('phototherapyPage.services.area2'), price: t('phototherapyPage.prices.area2') },
    { name: t('phototherapyPage.services.flash'), price: t('phototherapyPage.prices.flash') },
    { name: t('phototherapyPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('phototherapyPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">💡</div>
          <h1>{t('phototherapyPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('phototherapyPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('phototherapyPage.welcome')}</h2>
          <p className="subtitle">{t('phototherapyPage.lightTherapy')}</p>
          <p className="description">{t('phototherapyPage.description')}</p>
        </div>

        <div className="buttons-grid">
          {phototherapyServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('phototherapyPage.services.back') ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price)}
            >
              <div className="service-info-full">
                <span className="service-name-full">{service.name}</span>
                {service.price && <span className="service-price">{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>{t('phototherapyPage.footer.main')}</p>
        <p className="footer-info">{t('phototherapyPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default PhototherapyPage;