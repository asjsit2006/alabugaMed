import React from 'react';
import { useTranslation } from 'react-i18next';

const CTPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const ctServices = [
    { icon: '/icons/brain.png', name: t('ctPage.services.brain'), price: t('ctPage.prices.brain') },
    { icon: '/icons/spine.png', name: t('ctPage.services.spine'), price: t('ctPage.prices.spine') },
    { icon: '/icons/lungs.png', name: t('ctPage.services.lungs'), price: t('ctPage.prices.lungs') },
    { icon: '/icons/abdomen.png', name: t('ctPage.services.abdomen'), price: t('ctPage.prices.abdomen') },
    { icon: '/icons/kidneys.png', name: t('ctPage.services.kidneys'), price: t('ctPage.prices.kidneys') },
    { icon: '/icons/pelvis.png', name: t('ctPage.services.pelvis'), price: t('ctPage.prices.pelvis') },
    { icon: '/icons/sinuses.png', name: t('ctPage.services.sinuses'), price: t('ctPage.prices.sinuses') },
    { icon: '/icons/arm.png', name: t('ctPage.services.arm'), price: t('ctPage.prices.arm') },
    { icon: '/icons/leg.png', name: t('ctPage.services.leg'), price: t('ctPage.prices.leg') },
    { icon: '/icons/ear.png', name: t('ctPage.services.ear'), price: t('ctPage.prices.ear') },
    { icon: '/icons/aorta.png', name: t('ctPage.services.aorta'), price: t('ctPage.prices.aorta') },
    { icon: '/icons/back.png', name: t('ctPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('ctPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">
            <img src="/icons/kt.png" alt={t('ctPage.title')} width="40" height="40" />
          </div>
          <h1>{t('ctPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('ctPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('ctPage.welcome')}</h2>
          <p className="subtitle">{t('ctPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {ctServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('ctPage.services.back') ? 'back-btn' : 'ct-service-btn'}`}
              onClick={() => handleServiceClick(service.name, service.price)}
            >
              <span className="btn-icon">
                <img 
                  src={service.icon} 
                  alt={service.name} 
                  width="30" 
                  height="30" 
                />
              </span>
              <div className="service-info">
                <span className="service-name">{service.name}</span>
                {service.price && <span className="service-price">{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>{t('ctPage.footer.main')}</p>
        <p className="footer-info">{t('ctPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default CTPage;