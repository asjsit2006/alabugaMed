import React from 'react';
import { useTranslation } from 'react-i18next';

const BiochemistryPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const biochemistryServices = [
    { icon: '🧪', name: t('biochemistryPage.services.creatinine'), price: t('biochemistryPage.prices.creatinine') },
    { icon: '📊', name: t('biochemistryPage.services.uricAcid'), price: t('biochemistryPage.prices.uricAcid') },
    { icon: '🔬', name: t('biochemistryPage.services.urea'), price: t('biochemistryPage.prices.urea') },
    { icon: '📈', name: t('biochemistryPage.services.totalProtein'), price: t('biochemistryPage.prices.totalProtein') },
    { icon: '🩺', name: t('biochemistryPage.services.rheumatoidFactor'), price: t('biochemistryPage.prices.rheumatoidFactor') },
    { icon: '🔍', name: t('biochemistryPage.services.crp'), price: t('biochemistryPage.prices.crp') },
    { icon: '📋', name: t('biochemistryPage.services.triglycerides'), price: t('biochemistryPage.prices.triglycerides') },
    { icon: '💊', name: t('biochemistryPage.services.totalCholesterol'), price: t('biochemistryPage.prices.totalCholesterol') },
    { icon: '📉', name: t('biochemistryPage.services.hdl'), price: t('biochemistryPage.prices.hdl') },
    { icon: '📊', name: t('biochemistryPage.services.ldl'), price: t('biochemistryPage.prices.ldl') },
    { icon: '🍬', name: t('biochemistryPage.services.glucose'), price: t('biochemistryPage.prices.glucose') },
    { icon: '⏱️', name: t('biochemistryPage.services.gtt120'), price: t('biochemistryPage.prices.gtt120') },
    { icon: '🕒', name: t('biochemistryPage.services.gtt60120'), price: t('biochemistryPage.prices.gtt60120') },
    { icon: '🔬', name: t('biochemistryPage.services.ast'), price: t('biochemistryPage.prices.ast') },
    { icon: '📈', name: t('biochemistryPage.services.alt'), price: t('biochemistryPage.prices.alt') },
    { icon: '🧫', name: t('biochemistryPage.services.amylase'), price: t('biochemistryPage.prices.amylase') },
    { icon: '⚡', name: t('biochemistryPage.services.ggt'), price: t('biochemistryPage.prices.ggt') },
    { icon: '📏', name: t('biochemistryPage.services.alkalinePhosphatase'), price: t('biochemistryPage.prices.alkalinePhosphatase') },
    { icon: '🟡', name: t('biochemistryPage.services.indirectBilirubin'), price: t('biochemistryPage.prices.indirectBilirubin') },
    { icon: '🟨', name: t('biochemistryPage.services.totalBilirubin'), price: t('biochemistryPage.prices.totalBilirubin') },
    { icon: '🟠', name: t('biochemistryPage.services.directBilirubin'), price: t('biochemistryPage.prices.directBilirubin') },
    { icon: '⬅️', name: t('biochemistryPage.services.back'), price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === t('biochemistryPage.services.back')) {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">📊</div>
          <h1>{t('biochemistryPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('biochemistryPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('biochemistryPage.welcome')}</h2>
          <p className="subtitle">{t('biochemistryPage.chooseAnalysis')}</p>
        </div>

        <div className="buttons-grid">
          {biochemistryServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === t('biochemistryPage.services.back') ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name, service.price)}
            >
              <span className="btn-icon">{service.icon}</span>
              <div className="service-info">
                <span className="service-name">{service.name}</span>
                {service.price && <span className="service-price">{service.price}</span>}
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>{t('biochemistryPage.footer.main')}</p>
        <p className="footer-info">{t('biochemistryPage.footer.info')}</p>
      </footer>
    </>
  );
};

export default BiochemistryPage;