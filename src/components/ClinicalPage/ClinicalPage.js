// import React from 'react';

// const ClinicalPage = ({ onButtonClick, onBack }) => {
//   const clinicalServices = [
//     // Клинические исследования мочи
//     { 
//       section: 'МОЧА',
//       icon: '🧪', 
//       name: 'Общий анализ мочи скрининг (с микроскопией при выявлении патологических изменений)', 
//       price: '300 руб' 
//     },
//     { 
//       section: 'МОЧА',
//       icon: '🔬', 
//       name: 'Общий анализ мочи (с микроскопией)', 
//       price: '350 руб' 
//     },
//     { 
//       section: 'МОЧА',
//       icon: '📊', 
//       name: 'Определение активности альфа-амилазы в моче', 
//       price: '350 руб' 
//     },
//     { 
//       section: 'МОЧА',
//       icon: '📈', 
//       name: 'Исследование уровня глюкозы в моче', 
//       price: '350 руб' 
//     },
    
//     // Клинические исследования кала
//     { 
//       section: 'КАЛ',
//       icon: '🔍', 
//       name: 'Исследование соскоба на энтеробиоз', 
//       price: '330 руб' 
//     },
    
//     { 
//       section: 'НАЗАД',
//       icon: '⬅️', 
//       name: 'Назад', 
//       price: '' 
//     }
//   ];

//   const handleServiceClick = (serviceName, servicePrice) => {
//     if (serviceName === 'Назад') {
//       onBack();
//     } else {
//       onButtonClick(serviceName, servicePrice);
//     }
//   };

//   // Группируем услуги по секциям
//   const urineServices = clinicalServices.filter(service => service.section === 'МОЧА');
//   const stoolServices = clinicalServices.filter(service => service.section === 'КАЛ');
//   const backService = clinicalServices.find(service => service.section === 'НАЗАД');

//   return (
//     <>
//       {/* Шапка раздела клинических исследований */}
//       <header className="header">
//         <div className="clinic-logo">
//           <div className="logo-icon">🧪</div>
//           <h1>Клинические исследования</h1>
//         </div>
        
//         <div className="user-greeting">
//           <p>Анализы мочи и кала</p>
//         </div>
//       </header>

//       {/* Основной контент */}
//       <main className="main-content">
//         <div className="welcome-section">
//           <h2>Клинические исследования мочи и кала</h2>
//           <p className="subtitle">Выберите тип анализа</p>
//         </div>

//         {/* Секция исследований мочи */}
//         <div className="section-divider">
//           <h3>Клинические исследования мочи</h3>
//         </div>
//         <div className="buttons-grid">
//           {urineServices.map((service, index) => (
//             <button 
//               key={index}
//               className="service-btn"
//               onClick={() => handleServiceClick(service.name, service.price)}
//             >
//               <span className="btn-icon">{service.icon}</span>
//               <div className="service-info">
//                 <span className="service-name">{service.name}</span>
//                 {service.price && <span className="service-price">{service.price}</span>}
//               </div>
//             </button>
//           ))}
//         </div>

//         {/* Секция исследований кала */}
//         <div className="section-divider">
//           <h3>Клинические исследования кала</h3>
//         </div>
//         <div className="buttons-grid">
//           {stoolServices.map((service, index) => (
//             <button 
//               key={index}
//               className="service-btn"
//               onClick={() => handleServiceClick(service.name, service.price)}
//             >
//               <span className="btn-icon">{service.icon}</span>
//               <div className="service-info">
//                 <span className="service-name">{service.name}</span>
//                 {service.price && <span className="service-price">{service.price}</span>}
//               </div>
//             </button>
//           ))}
//         </div>

//         {/* Кнопка Назад */}
//         <div className="buttons-grid">
//           <button 
//             className="service-btn back-btn"
//             onClick={() => handleServiceClick(backService.name, backService.price)}
//           >
//             <span className="btn-icon">{backService.icon}</span>
//             <div className="service-info">
//               <span className="service-name">{backService.name}</span>
//             </div>
//           </button>
//         </div>
//       </main>

//       {/* Футер */}
//       <footer className="footer">
//         <p>Комплексная диагностика состояния организма</p>
//         <p className="footer-info">Результаты готовы в течение 1-2 рабочих дней</p>
//       </footer>
//     </>
//   );
// };

// export default ClinicalPage;

import React from 'react';

const ClinicalPage = ({ onButtonClick, onBack }) => {
  const clinicalServices = [
    { icon: '🧪', name: 'Общий анализ мочи скрининг (с микроскопией при выявлении патологических изменений)', price: '300 руб' },
    { icon: '🔬', name: 'Общий анализ мочи (с микроскопией)', price: '350 руб' },
    { icon: '📊', name: 'Определение активности альфа-амилазы в моче', price: '350 руб' },
    { icon: '📈', name: 'Исследование уровня глюкозы в моче', price: '350 руб' },
    { icon: '🔍', name: 'Исследование соскоба на энтеробиоз', price: '330 руб' },
    { icon: '⬅️', name: 'Назад', price: '' }
  ];

  const handleServiceClick = (serviceName, servicePrice) => {
    if (serviceName === 'Назад') {
      onBack();
    } else {
      onButtonClick(serviceName, servicePrice);
    }
  };

  return (
    <>
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🧪</div>
          <h1>Клинические исследования</h1>
        </div>
        
        <div className="user-greeting">
          <p>Анализы мочи и кала</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>Клинические исследования мочи и кала</h2>
          <p className="subtitle">Выберите тип анализа</p>
        </div>

        <div className="buttons-grid">
          {clinicalServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : ''}`}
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
        <p>Комплексная диагностика состояния организма</p>
        <p className="footer-info">Результаты готовы в течение 1-2 рабочих дней</p>
      </footer>
    </>
  );
};

export default ClinicalPage;