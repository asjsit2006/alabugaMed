import React from 'react';
import { useTranslation } from 'react-i18next';

const RemovalPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const removalServices = [
    { name: t('removalPage.services.body2mm'), price: t('removalPage.prices.body2mm') },
    { name: t('removalPage.services.face2mm'), price: t('removalPage.prices.face2mm') },
    { name: t('removalPage.services.body5mm'), price: t('removalPage.prices.body5mm') },
    { name: t('removalPage.services.face5mm'), price: t('removalPage.prices.face5mm') },
    { name: t('removalPage.services.complexity1'), price: t('removalPage.prices.complexity1') },
    { name: t('removalPage.services.complexity2'), price: t('removalPage.prices.complexity2') },
    { name: t('removalPage.services.complexity3'), price: t('removalPage.prices.complexity3') },
    { name: t('removalPage.services.over10mm1'), price: t('removalPage.prices.over10mm1') },
    { name: t('removalPage.services.over10mm2'), price: t('removalPage.prices.over10mm2') },
    { name: t('removalPage.services.over10mm3'), price: t('removalPage.prices.over10mm3') },
    { name: t('removalPage.services.over10mm4'), price: t('removalPage.prices.over10mm4') },
    { name: t('removalPage.services.papilloma'), price: t('removalPage.prices.papilloma') },
    { name: t('removalPage.services.wartsFace'), price: t('removalPage.prices.wartsFace') },
    { name: t('removalPage.services.wartsPlantar'), price: t('removalPage.prices.wartsPlantar') },
    { name: t('removalPage.services.condylomas'), price: t('removalPage.prices.condylomas') },
    { name: t('removalPage.services.papillomas10'), price: t('removalPage.prices.papillomas10') },
    { name: t('removalPage.services.papillomas20'), price: t('removalPage.prices.papillomas20') },
    { name: t('removalPage.services.cryotherapy05'), price: t('removalPage.prices.cryotherapy05') },
    { name: t('removalPage.services.cryotherapy06'), price: t('removalPage.prices.cryotherapy06') },
    { name: t('removalPage.services.cryotherapy10'), price: t('removalPage.prices.cryotherapy10') },
    { name: t('removalPage.services.cryotherapy19'), price: t('removalPage.prices.cryotherapy19') },
    { name: t('removalPage.services.anesthesia'), price: t('removalPage.prices.anesthesia') },
    { name: t('removalPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('removalPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🔬</div>
          <h1>{t('removalPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('removalPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('removalPage.welcome')}</h2>
          <p className="subtitle">{t('removalPage.chooseProcedure')}</p>
        </div>

        <div className="buttons-grid">
          {removalServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('removalPage.services.back') ? 'back-btn' : ''}`}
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
        <p>{t('removalPage.footer.main')}</p>
        <p className="footer-info">{t('removalPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default RemovalPage;