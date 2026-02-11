import React from 'react';
import { useTranslation } from 'react-i18next';


const PricePage = ({ 
  onButtonClick, 
  onBack, 
  onOpenRadiology, 
  onOpenLab, 
  onOpenCheckup, 
  onOpenFunctional, 
  onOpenCosmetology, 
  onOpenDoctors,
}) => {
  const { t, i18n } = useTranslation();
  
  const priceCategories = [
    { 
      icon: 'rentgen.png', 
      name: 'Лучевая диагностика',
      translationKey: 'radiology'
    },
    { 
      icon: 'lab.png', 
      name: 'Лабораторная диагностика',
      translationKey: 'labDiagnostics'
    },
    { 
      icon: 'checkup.png', 
      name: 'Check-up',
      translationKey: 'checkup'
    },
    { 
      icon: 'functional.png', 
      name: 'Функциональная диагностика',
      translationKey: 'functionalDiagnostics'
    },
    { 
      icon: 'cosmetology.png', 
      name: 'Косметология',
      translationKey: 'cosmetology'
    },
    // { 
    //   icon: 'doctors.png', 
    //   name: 'Прием специалиста',
    //   translationKey: 'doctorServices'
    // },
    { 
      icon: 'emergency.png', 
      name: 'Неотложка',
      translationKey: 'emergency'
    },
    { 
      icon: 'back.png', 
      name: 'Назад',
      translationKey: 'back'
    }
  ];

  const handleCategoryClick = (categoryName, translationKey) => {
    const englishName = translationKey ? t(`pricePage.categories.${translationKey}`) : categoryName;
    
    if (categoryName === 'Назад' || englishName === 'Back') {
      onBack();
    } else if (categoryName === 'Лучевая диагностика' || translationKey === 'radiology') {
      onOpenRadiology();
    } else if (categoryName === 'Лабораторная диагностика' || translationKey === 'labDiagnostics') {
      onOpenLab();
    } else if (categoryName === 'Check-up' || translationKey === 'checkup') {
      onOpenCheckup();
    } else if (categoryName === 'Функциональная диагностика' || translationKey === 'functionalDiagnostics') {
      onOpenFunctional();
    } else if (categoryName === 'Косметология' || translationKey === 'cosmetology') {
      onOpenCosmetology();
    } else if (categoryName === 'Прием специалиста' || translationKey === 'doctorServices') {
      onOpenDoctors();
    }
     else {
      onButtonClick(englishName || categoryName);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">
            <img src="/icons/price.png" alt={t('pricePage.title') || "Прайс-лист"} width="40" height="40" />
          </div>
          <h1>{t('pricePage.title') || "Прайс-лист"}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('pricePage.subtitle') || "Выберите категорию услуг"}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('pricePage.welcome') || "Наши услуги и цены"}</h2>
          <p className="subtitle">{t('pricePage.chooseCategory') || "Выберите интересующую категорию"}</p>
        </div>

        <div className="buttons-grid">
          {priceCategories.map((category, index) => {
            const translatedName = t(`pricePage.categories.${category.translationKey}`) || category.name;
            const isBack = category.name === 'Назад' || translatedName === 'Back';
            
            return (
              <button 
                key={index}
                className={`service-btn ${isBack ? 'back-btn' : ''}`}
                onClick={() => handleCategoryClick(category.name, category.translationKey)}
              >
                <span className="btn-icon">
                  <img 
                    src={`/icons/${category.icon}`} 
                    alt={translatedName} 
                    width="30" 
                    height="30" 
                  />
                </span>
                <span className="btn-text">{translatedName}</span>
              </button>
            );
          })}
        </div>
      </main>

      <footer className="footer">
        <p>{t('pricePage.footer.main') || "Актуальные цены • Предварительная запись"}</p>
        <p className="footer-info">
          {t('pricePage.footer.info') || "Цены могут меняться в зависимости от сложности процедуры"}
        </p>
      </footer>
    </>
  );
};

export default PricePage;