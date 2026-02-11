import React from 'react';
import { useTranslation } from 'react-i18next';

const SkinResurfacingPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const resurfacingServices = [
    { name: t('skinResurfacingPage.services.face'), price: t('skinResurfacingPage.prices.face') },
    { name: t('skinResurfacingPage.services.faceNeck'), price: t('skinResurfacingPage.prices.faceNeck') },
    { name: t('skinResurfacingPage.services.faceNeckDecollete'), price: t('skinResurfacingPage.prices.faceNeckDecollete') },
    { name: t('skinResurfacingPage.services.faceNeckDecolleteHands'), price: t('skinResurfacingPage.prices.faceNeckDecolleteHands') },
    { name: t('skinResurfacingPage.services.decollete'), price: t('skinResurfacingPage.prices.decollete') },
    { name: t('skinResurfacingPage.services.hands'), price: t('skinResurfacingPage.prices.hands') },
    { name: t('skinResurfacingPage.services.periorbital'), price: t('skinResurfacingPage.prices.periorbital') },
    { name: t('skinResurfacingPage.services.backHalf'), price: t('skinResurfacingPage.prices.backHalf') },
    { name: t('skinResurfacingPage.services.forehead'), price: t('skinResurfacingPage.prices.forehead') },
    { name: t('skinResurfacingPage.services.nose'), price: t('skinResurfacingPage.prices.nose') },
    { name: t('skinResurfacingPage.services.chin'), price: t('skinResurfacingPage.prices.chin') },
    { name: t('skinResurfacingPage.services.neck'), price: t('skinResurfacingPage.prices.neck') },
    { name: t('skinResurfacingPage.services.cheeks'), price: t('skinResurfacingPage.prices.cheeks') },
    { name: t('skinResurfacingPage.services.intimate'), price: t('skinResurfacingPage.prices.intimate') },
    { name: t('skinResurfacingPage.services.elbows'), price: t('skinResurfacingPage.prices.elbows') },
    { name: t('skinResurfacingPage.services.armsAbove'), price: t('skinResurfacingPage.prices.armsAbove') },
    { name: t('skinResurfacingPage.services.area1'), price: t('skinResurfacingPage.prices.area1') },
    { name: t('skinResurfacingPage.services.area2'), price: t('skinResurfacingPage.prices.area2') },
    { name: t('skinResurfacingPage.services.lips'), price: t('skinResurfacingPage.prices.lips') },
    { name: t('skinResurfacingPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('skinResurfacingPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">✨</div>
          <h1>{t('skinResurfacingPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('skinResurfacingPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('skinResurfacingPage.welcome')}</h2>
          <p className="subtitle">{t('skinResurfacingPage.laserResurfacing')}</p>
          <p className="description">{t('skinResurfacingPage.description')}</p>
        </div>

        <div className="buttons-grid">
          {resurfacingServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('skinResurfacingPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('skinResurfacingPage.footer.main')}</p>
        <p className="footer-info">{t('skinResurfacingPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default SkinResurfacingPage;