import React from 'react';

const MRIPage = ({ onButtonClick, onBack }) => {
  const mriServices = [
    { icon: '🦴', name: 'МРТ крестцового отдела позвоночника и копчика', price: '5600 руб' },
    { icon: '📏', name: 'МРТ поясничного отдела позвоночника', price: '4200 руб' },
    { icon: '📐', name: 'МРТ грудного отдела', price: '4200 руб' },
    { icon: '🔍', name: 'МРТ шейного отдела', price: '4600 руб' },
    { icon: '🧠', name: 'МРТ головной мозг', price: '4100 руб' },
    { icon: '👃', name: 'МРТ пазух носа до и после лечения', price: '4800 руб' },
    { icon: '🩸', name: 'МРТ артерий головного мозга', price: '4600 руб' },
    { icon: '💧', name: 'МРТ вен головного мозга', price: '5000 руб' },
    { icon: '🔄', name: 'МРТ околоносовых пазух', price: '3600 руб' },
    { icon: '👁️', name: 'МРТ области глазных орбит', price: '4300 руб' },
    { icon: '⚙️', name: 'МРТ гипофиза', price: '3800 руб' },
    { icon: '🦵', name: 'МРТ мягких тканей', price: '6000 руб' },
    { icon: '🔎', name: 'МРТ брюшного отдела', price: '5700 руб' },
    { icon: '📦', name: 'МРТ забрюшного пространства', price: '5800 руб' },
    { icon: '🔄', name: 'МРТ органов малого таза', price: '5600 руб' },
    { icon: '🧬', name: 'МРТ прямой кишки', price: '6000 руб' },
    { icon: '🔬', name: 'МРТ мошонки', price: '5500 руб' },
    { icon: '💎', name: 'МРТ предстательной железы', price: '5650 руб' },
    { icon: '💪', name: 'МРТ плечевого сплетения', price: '5100 руб' },
    { icon: '🦾', name: 'МРТ поясничного-крестцового сплетения', price: '5400 руб' },
    { icon: '❤️', name: 'МРТ сосуды любого отдела', price: '10400 руб' },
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
      {/* Шапка раздела МРТ */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🔬</div>
          <h1>Магнитно-резонансная томография</h1>
        </div>
        
        <div className="user-greeting">
          <p>Высокоточная диагностика без излучения</p>
        </div>
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>МРТ исследования</h2>
          <p className="subtitle">Выберите тип магнитно-резонансной томографии</p>
        </div>

        {/* Сетка кнопок МРТ услуг */}
        <div className="buttons-grid">
          {mriServices.map((service, index) => (
            <button 
              key={index}
              className={`service-btn ${service.name === 'Назад' ? 'back-btn' : 'mri-service-btn'}`}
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

      {/* Футер */}
      <footer className="footer">
        <p>Безопасная диагностика • Высокое разрешение снимков</p>
        <p className="footer-info">Исследования проводятся на современном оборудовании экспертного класса</p>
      </footer>
    </>
  );
};

export default MRIPage;