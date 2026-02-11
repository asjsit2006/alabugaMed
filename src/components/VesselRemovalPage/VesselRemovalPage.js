import React from 'react';
import { useTranslation } from 'react-i18next';

const VesselRemovalPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const vesselServices = [
    { name: t('vesselRemovalPage.services.forehead'), price: t('vesselRemovalPage.prices.forehead') },
    { name: t('vesselRemovalPage.services.noseArea'), price: t('vesselRemovalPage.prices.noseArea') },
    { name: t('vesselRemovalPage.services.chin'), price: t('vesselRemovalPage.prices.chin') },
    { name: t('vesselRemovalPage.services.neck'), price: t('vesselRemovalPage.prices.neck') },
    { name: t('vesselRemovalPage.services.cheekbone'), price: t('vesselRemovalPage.prices.cheekbone') },
    { name: t('vesselRemovalPage.services.intimate'), price: t('vesselRemovalPage.prices.intimate') },
    { name: t('vesselRemovalPage.services.noseChin'), price: t('vesselRemovalPage.prices.noseChin') },
    { name: t('vesselRemovalPage.services.decollete'), price: t('vesselRemovalPage.prices.decollete') },
    { name: t('vesselRemovalPage.services.hemangioma'), price: t('vesselRemovalPage.prices.hemangioma') },
    { name: t('vesselRemovalPage.services.pointVessel'), price: t('vesselRemovalPage.prices.pointVessel') },
    { name: t('vesselRemovalPage.services.legsAbove'), price: t('vesselRemovalPage.prices.legsAbove') },
    { name: t('vesselRemovalPage.services.legsBelow'), price: t('vesselRemovalPage.prices.legsBelow') },
    { name: t('vesselRemovalPage.services.poikiloderma10'), price: t('vesselRemovalPage.prices.poikiloderma10') },
    { name: t('vesselRemovalPage.services.poikiloderma20'), price: t('vesselRemovalPage.prices.poikiloderma20') },
    { name: t('vesselRemovalPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('vesselRemovalPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🩸</div>
          <h1>{t('vesselRemovalPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('vesselRemovalPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('vesselRemovalPage.welcome')}</h2>
          <p className="subtitle">{t('vesselRemovalPage.effectiveRemoval')}</p>
        </div>

        <div className="buttons-grid">
          {vesselServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('vesselRemovalPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('vesselRemovalPage.footer.main')}</p>
        <p className="footer-info">{t('vesselRemovalPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default VesselRemovalPage;