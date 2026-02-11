import React from 'react';
import { useTranslation } from 'react-i18next';

const MRIPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const mriServices = [
    { icon: '/icons/spine-sacral.png', name: t('mriPage.services.sacralSpine'), price: t('mriPage.prices.sacralSpine') },
    { icon: '/icons/spine.png', name: t('mriPage.services.lumbarSpine'), price: t('mriPage.prices.lumbarSpine') },
    { icon: '/icons/spine-thoracic.png', name: t('mriPage.services.thoracicSpine'), price: t('mriPage.prices.thoracicSpine') },
    { icon: '/icons/spine-cervical.png', name: t('mriPage.services.cervicalSpine'), price: t('mriPage.prices.cervicalSpine') },
    { icon: '/icons/brain.png', name: t('mriPage.services.brain'), price: t('mriPage.prices.brain') },
    { icon: '/icons/sinuses.png', name: t('mriPage.services.sinusesTreatment'), price: t('mriPage.prices.sinusesTreatment') },
    { icon: '/icons/brain-arteries.png', name: t('mriPage.services.brainArteries'), price: t('mriPage.prices.brainArteries') },
    { icon: '/icons/brain-veins.png', name: t('mriPage.services.brainVeins'), price: t('mriPage.prices.brainVeins') },
    { icon: '/icons/sinuses.png', name: t('mriPage.services.paranasalSinuses'), price: t('mriPage.prices.paranasalSinuses') },
    { icon: '/icons/eye-orbit.png', name: t('mriPage.services.eyeOrbits'), price: t('mriPage.prices.eyeOrbits') },
    { icon: '/icons/pituitary.png', name: t('mriPage.services.pituitary'), price: t('mriPage.prices.pituitary') },
    { icon: '/icons/soft-tissue.png', name: t('mriPage.services.softTissues'), price: t('mriPage.prices.softTissues') },
    { icon: '/icons/abdomen.png', name: t('mriPage.services.abdominal'), price: t('mriPage.prices.abdominal') },
    { icon: '/icons/retroperitoneal.png', name: t('mriPage.services.retroperitoneal'), price: t('mriPage.prices.retroperitoneal') },
    { icon: '/icons/pelvis.png', name: t('mriPage.services.pelvis'), price: t('mriPage.prices.pelvis') },
    { icon: '/icons/rectum.png', name: t('mriPage.services.rectum'), price: t('mriPage.prices.rectum') },
    { icon: '/icons/scrotum.png', name: t('mriPage.services.scrotum'), price: t('mriPage.prices.scrotum') },
    { icon: '/icons/prostate.png', name: t('mriPage.services.prostate'), price: t('mriPage.prices.prostate') },
    { icon: '/icons/brachial-plexus.png', name: t('mriPage.services.brachialPlexus'), price: t('mriPage.prices.brachialPlexus') },
    { icon: '/icons/lumbar-plexus.png', name: t('mriPage.services.lumbarPlexus'), price: t('mriPage.prices.lumbarPlexus') },
    { icon: '/icons/vessels.png', name: t('mriPage.services.vessels'), price: t('mriPage.prices.vessels') },
    { icon: '/icons/back.png', name: t('mriPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('mriPage.services.back')) {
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
            <img src="/icons/rentgen.png" alt={t('mriPage.title')} width="40" height="40" />
          </div>
          <h1>{t('mriPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('mriPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('mriPage.welcome')}</h2>
          <p className="subtitle">{t('mriPage.chooseStudy')}</p>
        </div>

        <div className="buttons-grid">
          {mriServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('mriPage.services.back') ? 'back-btn' : 'mri-service-btn'}`}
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
        <p>{t('mriPage.footer.main')}</p>
        <p className="footer-info">{t('mriPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default MRIPage;