import React from 'react';

const PricePage = ({ onButtonClick, onBack, onOpenRadiology, onOpenLab, onOpenCheckup, onOpenFunctional, onOpenCosmetology, onOpenDoctors }) => {
  const priceCategories = [
    { icon: '📡', name: 'Лучевая диагностика' },
    { icon: '🧪', name: 'Лабораторная диагностика' },
    { icon: '🔍', name: 'Check-up' },
    { icon: '📊', name: 'Функциональная диагностика' },
    { icon: '💄', name: 'Косметология' },
    { icon: '👨‍⚕️', name: 'Консультации и услуги врачей' },
    { icon: '🚑', name: 'Неотложка' },
    { icon: '⬅️', name: 'Назад' }
  ];

  const handleCategoryClick = (categoryName) => {
    if (categoryName === 'Назад') {
      onBack();
    } else if (categoryName === 'Лучевая диагностика') {
      onOpenRadiology();
    } else if (categoryName === 'Лабораторная диагностика') {
      onOpenLab();
    } else if (categoryName === 'Check-up') {
      onOpenCheckup();
    } else if (categoryName === 'Функциональная диагностика') {
      onOpenFunctional();
    } else if (categoryName === 'Косметология') {
      onOpenCosmetology();
    } else if (categoryName === 'Консультации и услуги врачей') {
      onOpenDoctors();
    } else {
      onButtonClick(categoryName);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">💰</div>
          <h1>Прайс-лист</h1>
        </div>
        
        <div className="user-greeting">
          <p>Выберите категорию услуг</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Наши услуги и цены</h2>
          <p className="subtitle">Выберите интересующую категорию</p>
        </div>

        <div className="buttons-grid">
          {priceCategories.map((category, index) => (
            <button 
              key={index}
              className={`service-btn ${category.name === 'Назад' ? 'back-btn' : ''}`}
              onClick={() => handleCategoryClick(category.name)}
            >
              <span className="btn-icon">{category.icon}</span>
              <span className="btn-text">{category.name}</span>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Актуальные цены • Предварительная запись</p>
        <p className="footer-info">Цены могут меняться в зависимости от сложности процедуры</p>
      </footer>
    </>
  );
};

export default PricePage;