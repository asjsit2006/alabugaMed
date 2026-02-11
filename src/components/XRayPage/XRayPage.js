import React from 'react';
import { useTranslation } from 'react-i18next';

const XRayPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const xrayServices = [
    { icon: '/icons/ear.png', name: t('xrayPage.services.ear'), price: t('xrayPage.prices.ear') },
    { icon: '/icons/sinuses.png', name: t('xrayPage.services.nose'), price: t('xrayPage.prices.nose') },
    { icon: '/icons/skull.png', name: t('xrayPage.services.skull'), price: t('xrayPage.prices.skull') },
    { icon: '/icons/lungs.png', name: t('xrayPage.services.lungs'), price: t('xrayPage.prices.lungs') },
    { icon: '/icons/rentgen.png', name: t('xrayPage.services.fluorography'), price: t('xrayPage.prices.fluorography') },
    { icon: '/icons/abdomen.png', name: t('xrayPage.services.abdomen'), price: t('xrayPage.prices.abdomen') },
    { icon: '/icons/leg.png', name: t('xrayPage.services.thigh'), price: t('xrayPage.prices.thigh') },
    { icon: '/icons/spine.png', name: t('xrayPage.services.chestSpine'), price: t('xrayPage.prices.chestSpine') },
    { icon: '/icons/foot.png', name: t('xrayPage.services.foot'), price: t('xrayPage.prices.foot') },
    { icon: '/icons/joint.png', name: t('xrayPage.services.joint'), price: t('xrayPage.prices.joint') },
    { icon: '/icons/spine.png', name: t('xrayPage.services.neckSpine'), price: t('xrayPage.prices.neckSpine') },
    { icon: '/icons/clavicle.png', name: t('xrayPage.services.clavicle'), price: t('xrayPage.prices.clavicle') },
    { icon: '/icons/pelvis.png', name: t('xrayPage.services.pelvis'), price: t('xrayPage.prices.pelvis') },
    { icon: '/icons/scapula.png', name: t('xrayPage.services.scapula'), price: t('xrayPage.prices.scapula') },
    { icon: '/icons/arm.png', name: t('xrayPage.services.shoulder'), price: t('xrayPage.prices.shoulder') },
    { icon: '/icons/spine.png', name: t('xrayPage.services.lumbarSpine'), price: t('xrayPage.prices.lumbarSpine') },
    { icon: '/icons/mammography.png', name: t('xrayPage.services.mammography'), price: t('xrayPage.prices.mammography') },
    { icon: '/icons/back.png', name: t('xrayPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('xrayPage.services.back')) {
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
            <img src="/icons/mmg.png" alt={t('xrayPage.title')} width="40" height="40" />
          </div>
          <h1>{t('xrayPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('xrayPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('xrayPage.welcome')}</h2>
          <p className="subtitle">{t('xrayPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {xrayServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('xrayPage.services.back') ? 'back-btn' : 'xray-service-btn'}`}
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
        <p>{t('xrayPage.footer.main')}</p>
        <p className="footer-info">{t('xrayPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default XRayPage;