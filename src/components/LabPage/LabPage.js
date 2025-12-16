import React from 'react';

const LabPage = ({ onButtonClick, onBack, onOpenMicroscopy, onOpenMicroscopyUro, onOpenClinical, onOpenBlood, onOpenBiochemistry, onOpenCoagulation, onOpenSerology, onOpenExpress, onOpenCytology }) => {
  const labServices = [
    { icon: '🔬', name: 'Микроскопическое исследование и патогенные грибы', price: '' },
    { icon: '📊', name: 'Микроскопическое исследование', price: '' },
    { icon: '🧪', name: 'Клиническое исследование мочи/кала', price: '' },
    { icon: '💉', name: 'Клиническое исследование крови', price: '' },
    { icon: '📈', name: 'Биохимическое исследование крови', price: '' },
    { icon: '🩸', name: 'Исследование свертываемости крови', price: '' },
    { icon: '🧫', name: 'Серологические исследования', price: '' },
    { icon: '⚡', name: 'Экспресс-тестирование', price: '' },
    { icon: '🔍', name: 'Цитология', price: '' },
    { icon: '⬅️', name: 'Назад', price: '' }
  ];

  const handleServiceClick = (serviceName) => {
    if (serviceName === 'Назад') {
      onBack();
    } else if (serviceName === 'Микроскопическое исследование и патогенные грибы') {
      onOpenMicroscopy();
    } else if (serviceName === 'Микроскопическое исследование') {
      onOpenMicroscopyUro();
    } else if (serviceName === 'Клиническое исследование мочи/кала') {
      onOpenClinical();
    } else if (serviceName === 'Клиническое исследование крови') {
      onOpenBlood();
    } else if (serviceName === 'Биохимическое исследование крови') {
      onOpenBiochemistry();
    } else if (serviceName === 'Исследование свертываемости крови') {
      onOpenCoagulation();
    } else if (serviceName === 'Серологические исследования') {
      onOpenSerology();
    } else if (serviceName === 'Экспресс-тестирование') {
      onOpenExpress();
    } else if (serviceName === 'Цитология') {
      onOpenCytology();
    } else {
      onButtonClick(serviceName);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🧪</div>
          <h1>Лабораторная диагностика</h1>
        </div>
        
        <div className="user-greeting">
          <p>Точные анализы на современном оборудовании</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Лабораторные исследования</h2>
          <p className="subtitle">Выберите тип лабораторного исследования</p>
        </div>

        <div className="buttons-grid">
          {labServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''}`}
              onClick={() => handleServiceClick(service.name)}
            >
              <span className="btn-icon">{service.icon}</span>
              <div className="service-info">
                <span className="service-name">{service.name}</span>
              </div>
            </button>
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Высокая точность • Быстрые результаты</p>
        <p className="footer-info">Все анализы выполняются в собственной лаборатории</p>
      </footer>
    </>
  );
};

export default LabPage;