import React, { useState } from 'react';

const DoctorServicesPage = ({ onButtonClick, onBack, doctor }) => {
  const [selectedServices, setSelectedServices] = useState([]);

const servicesBySpecialty = {
    "Оториноларинголог": [
      { id: 1, name: 'Анемизация слизистой носа (инфильтрационная)', price: '800 руб.' },
      { id: 2, name: 'Введение лекарственных препаратов в барабанную полость транстимпанально', price: '500 руб.' },
      { id: 3, name: 'Вскрытие паратонзиллярного абсцесса', price: '2500 руб.' },
      { id: 4, name: 'Иссечение синехий и атрезий носа', price: '4000 руб.' },
      { id: 5, name: 'Ларингоскопия (с использованием эндоскопической техники)', price: '1500 руб.' },
      { id: 6, name: 'Механическая остановка кровотечения (передняя и задняя тампонада носа)', price: '2500 руб.' },
      { id: 7, name: 'Парацентез', price: '3000 руб.' },
      { id: 8, name: 'Прием врача-оториноларинголога первичный (с использованием видеоэндоскопической техники)', price: '2500 руб.' },
      { id: 9, name: 'Прием врача-оториноларинголога повторный (с использованием видеоэндоскопической техники)', price: '2000 руб.' },
      { id: 10, name: 'Промывание околоносовых пазух и носа методом вакуумного перемещения (Кукушка)', price: '1200 руб.' },
      { id: 11, name: 'Пункция околоносовых пазух', price: '1500 руб.' },
      { id: 12, name: 'Тональная аудиометрия', price: '1500 руб.' },
      { id: 13, name: 'Удаление инородного тела носа', price: '1500 руб.' },
      { id: 14, name: 'Удаление полипов носовых ходов (1 ед.)', price: '3000 руб.' },
      { id: 15, name: 'Удаление ушной серы (серной пробки) с 2 сторон', price: '1500 руб.' },
      { id: 16, name: 'Анемизация слизистой носа (аппликационная)', price: '500 руб.' },
      { id: 17, name: 'Введение лекарственных препаратов в наружный слуховой проход', price: '500 руб.' }
    ],
    "Педиатр": [
      { id: 1, name: 'Прием врача-педиатра первичный', price: '2000 руб.' },
      { id: 2, name: 'Прием врача-педиатра первичный (с выездом на дом в пределах г.)', price: '4000 руб.' },
      { id: 3, name: 'Прием врача-педиатра повторный', price: '1500 руб.' },
      { id: 4, name: 'Профилактический прием врача-педиатра', price: '500 руб.' }
    ],
    "Психиатр": [
      { id: 1, name: 'Прием врача-психиатра-нарколога первичный', price: '2000 руб.' },
      { id: 2, name: 'Прием врача-психиатра-нарколога повторный', price: '2000 руб.' }
    ],
    "Дерматолог": [
      { id: 1, name: 'Криодеструкция кожи (Аппарат CryoPro, новообразование до 0,5 см.)', price: '850 руб.' },
      { id: 2, name: 'Прием врача-дерматовенеролога (по вопросу лазерной шлифовки)', price: '12000 руб.' },
      { id: 3, name: 'Прием врача-дерматовенеролога (по вопросу фототерапии кожи)', price: '12000 руб.' },
      { id: 4, name: 'Прием врача-дерматовенеролога первичный', price: '2000 руб.' },
      { id: 5, name: 'Прием врача-дерматовенеролога первичный (по проблемам акне)', price: '3500 руб.' },
      { id: 6, name: 'Прием врача-дерматовенеролога повторный', price: '1500 руб.' },
      { id: 7, name: 'Профилактический прием врача-дерматовенеролога', price: '500 руб.' },
      { id: 8, name: 'Соскоб кожи', price: '500 руб.' },
      { id: 9, name: 'Удаление доброкачественных новообразований кожи (кондилом, бородавок электрохирургическим методом)', price: '500 руб.' },
      { id: 10, name: 'Удаление доброкачественных новообразований кожи (кондилом, бородавок криохирургическим методом)', price: '400 руб.' },
      { id: 11, name: 'Удаление доброкачественных новообразований кожи (Папилломы)', price: '4000 руб.' },
      { id: 12, name: 'Удаление доброкачественных новообразований кожи (С применением жидкого азота, новообразование 0,6 - 0,9 см.)', price: '1500 руб.' },
      { id: 13, name: 'Удаление доброкачественных новообразований кожи (Папилломы)', price: '850 руб.' },
      { id: 14, name: 'Удаление доброкачественных новообразований кожи (Удаление лазерным методом бородавок на лице, за 1 шт.)', price: '4000 руб.' },
      { id: 15, name: 'Удаление доброкачественных новообразований кожи (Удаление поверхностных новообразований кожи до 2 мм на лице)', price: '1500 руб.' },
      { id: 16, name: 'Удаление доброкачественных новообразований кожи (Удаление поверхностных новообразований кожи до 5 мм на лице)', price: '2000 руб.' },
      { id: 17, name: 'Удаление доброкачественных новообразований кожи (Удаление поверхностных новообразований кожи до 5 мм на теле)', price: '3000 руб.' }
    ],
    "Офтальмолог": [
      { id: 1, name: 'Биомикроскопия глаза', price: '500 руб.' },
      { id: 2, name: 'Визометрия (определение остроты зрения)', price: '400 руб.' },
      { id: 3, name: 'Зондирование слезно-носового канала', price: '1500 руб.' },
      { id: 4, name: 'Измерение угла косоглазия', price: '500 руб.' },
      { id: 5, name: 'Инстилляция лекарственных веществ в конъюнктивную полость', price: '100 руб.' },
      { id: 6, name: 'Определение бинокулярного зрения (тест Соколова, четырехточечный тест)', price: '400 руб.' },
      { id: 7, name: 'Офтальмоскопия (исследование глазного дна)', price: '800 руб.' },
      { id: 8, name: 'Офтальмотонометрия (определение бесконтактного ВГД)', price: '400 руб.' },
      { id: 9, name: 'Пара- и ретробульбарные инъекции', price: '800 руб.' },
      { id: 10, name: 'Периметрия статическая (определение границ полей зрения)', price: '500 руб.' },
      { id: 11, name: 'Прием врача-офтальмолога первичный (визометрия, авторефрактометрия, биомикроскопия, офтальмоскопия)', price: '2000 руб.' },
      { id: 12, name: 'Прием врача-офтальмолога повторный (визометрия, авторефрактометрия, биомикроскопия, офтальмоскопия)', price: '1500 руб.' },
      { id: 13, name: 'Промывание слезных путей', price: '1700 руб.' },
      { id: 14, name: 'Профилактический прием врача-офтальмолога (без обследований)', price: '500 руб.' },
      { id: 15, name: 'Рефрактометрия (определение преломляющей силы глаза)', price: '400 руб.' },
      { id: 16, name: 'Скиаскопия (субъективный метод определения рефракции)', price: '400 руб.' },
      { id: 17, name: 'Удаление инородного тела из переднего сегмента глаза', price: '550 руб.' }
    ],
    "Невролог": [
      { id: 1, name: 'Массаж верхней конечности медицинский (обе конечности)', price: '600 руб.' },
      { id: 2, name: 'Массаж нижней конечности медицинский (обе конечности)', price: '600 руб.' },
      { id: 3, name: 'Массаж спины медицинский (медовый массаж спины)', price: '2100 руб.' },
      { id: 4, name: 'Массаж спины медицинский (продолжительность 45 мин.)', price: '1400 руб.' },
      { id: 5, name: 'Массаж шеи медицинский', price: '900 руб.' },
      { id: 6, name: 'Общий массаж медицинский (антицеллюлитный массаж)', price: '2100 руб.' },
      { id: 7, name: 'Общий массаж медицинский (вакуумно-баночный массаж, 1 час - спина)', price: '1600 руб.' },
      { id: 8, name: 'Общий массаж медицинский (лимфодренажный массаж, 1 час.)', price: '2600 руб.' },
      { id: 9, name: 'Общий массаж медицинский (расслабляющий массаж всего тела)', price: '1900 руб.' },
      { id: 10, name: 'Общий массаж медицинский (спортивно-оздоровительный массаж, 1 час)', price: '2100 руб.' },
      { id: 11, name: 'Общий массаж медицинский (шея, спина, руки и ноги, 1 час)', price: '2100 руб.' },
      { id: 12, name: 'Общий массаж медицинский (шея, спина, руки и ноги, 1,5 часа)', price: '3100 руб.' },
      { id: 13, name: 'Прием врача-невролога (по вопросу мануальной терапии, 1 отдел позвоночника, 30 минут)', price: '3000 руб.' },
      { id: 14, name: 'Прием врача-невролога (по вопросу мануальной терапии, 2 отдела позвоночника, 45 минут)', price: '4500 руб.' },
      { id: 15, name: 'Прием врача-невролога (по вопросу мануальной терапии, 3 сеанса, шейно-грудной и пояснично-крестцовый отделы позвоночника, 1 час)', price: '16000 руб.' },
      { id: 16, name: 'Прием врача-невролога (по вопросу мануальной терапии, шейно-грудной и пояснично-крестцовый отделы позвоночника, 1 час)', price: '6000 руб.' },
      { id: 17, name: 'Прием врача-невролога первичный (30 минут)', price: '2000 руб.' }
    ],
    "Стоматолог": [
      { id: 1, name: 'Прием врача-стоматолога первичный (консультация)', price: '1000 руб.' },
      { id: 2, name: 'Профессиональная гигиена полости рта', price: '3500 руб.' },
      { id: 3, name: 'Лечение кариеса (1 поверхность)', price: '3500 руб.' },
      { id: 4, name: 'Лечение кариеса (2 поверхности)', price: '4500 руб.' },
      { id: 5, name: 'Эндодонтическое лечение (лечение каналов, 1 канал)', price: '3000 руб.' },
      { id: 6, name: 'Постановка светоотверждаемой пломбы', price: '3000 руб.' },
      { id: 7, name: 'Удаление зуба простое', price: '2500 руб.' },
      { id: 8, name: 'Удаление зуба сложное', price: '4500 руб.' },
      { id: 9, name: 'Рентгенография зуба (прицельный снимок)', price: '500 руб.' },
      { id: 10, name: 'Отбеливание зубов ZOOM', price: '15000 руб.' },
      { id: 11, name: 'Изготовление временной коронки', price: '2000 руб.' },
      { id: 12, name: 'Снятие зубных отложений Air-Flow', price: '2500 руб.' },
      { id: 13, name: 'Профилактический осмотр стоматолога', price: '500 руб.' },
      { id: 14, name: 'Лечение пародонтита', price: '3000 руб.' },
      { id: 15, name: 'Лечение стоматита', price: '1800 руб.' },
      { id: 16, name: 'Удаление зубного камня ультразвуком', price: '2000 руб.' },
      { id: 17, name: 'Анестезия аппликационная', price: '200 руб.' }
    ]
  };

  // Выбираем услуги в зависимости от специальности врача
  const services = servicesBySpecialty[doctor.specialty] || [];

  const toggleService = (serviceId) => {
    if (selectedServices.includes(serviceId)) {
      setSelectedServices(selectedServices.filter(id => id !== serviceId));
    } else {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const handleBookAppointment = () => {
    const selectedServiceNames = services
      .filter(service => selectedServices.includes(service.id))
      .map(service => `${service.name} - ${service.price}`);
    
    if (selectedServiceNames.length > 0) {
      onButtonClick(`Запись к ${doctor.name}: ${selectedServiceNames.join('; ')}`);
    } else {
      onButtonClick(`Запись на консультацию к ${doctor.name}`);
    }
  };

  const totalPrice = services
    .filter(service => selectedServices.includes(service.id))
    .reduce((sum, service) => sum + parseInt(service.price.replace(' руб.', '').replace(/\s/g, '')), 0);

  return (
    <div className="doctor-services-page">
      {/* Кнопка назад */}
      <div className="services-header">
        <button className="service-btn back-btn" onClick={onBack}>
          <span className="btn-icon">←</span>
          <span className="btn-text">Назад к врачам</span>
        </button>
      </div>

      {/* Заголовок врача с фото */}
      <div className="doctor-services-header">
        <div className="doctor-services-photo">
          <div className="doctor-photo-frame-small">
            <img 
              src={doctor.photo} 
              alt={doctor.name}
              className="doctor-photo-img-small"
              onError={(e) => {
                e.target.style.display = 'none';
                // Fallback иконка в зависимости от специальности
                let fallbackIcon = "👨‍⚕️";
                if (doctor.specialty === "Оториноларинголог") fallbackIcon = "👂";
                else if (doctor.specialty === "Педиатр") fallbackIcon = "👶";
                else if (doctor.specialty === "Психиатр") fallbackIcon = "🧠";
                else if (doctor.specialty === "Дерматолог") fallbackIcon = "🌸";
                else if (doctor.specialty === "Офтальмолог") fallbackIcon = "👁️";
                else if (doctor.specialty === "Стоматолог") fallbackIcon = "🦷";
                else if (doctor.specialty === "Невролог") fallbackIcon = "⚡";
                
                e.target.parentElement.innerHTML = 
                  `<div class="doctor-photo-fallback-small">${fallbackIcon}</div>`;
              }}
            />
          </div>
        </div>
        <div className="doctor-services-title">
          <h2>{doctor.specialty.toUpperCase()}</h2>
          <p className="doctor-full-name">{doctor.name}</p>
        </div>
      </div>

      {/* Список услуг */}
      <div className="services-list-section">
        <div className="section-divider">
          <h3>Услуги врача</h3>
          {/* <p>Выберите нужные услуги</p> */}
        </div>

        <div className="services-scroll-container">
          {services.length > 0 ? (
            services.map((service) => (
              <div 
                key={service.id}
                className={`service-item ${selectedServices.includes(service.id) ? 'selected' : ''}`}
                onClick={() => toggleService(service.id)}
              >
                <div className="service-checkbox">
                  {selectedServices.includes(service.id) ? '✓' : ''}
                </div>
                <div className="service-details">
                  <h4 className="service-item-name">{service.name}</h4>
                  <div className="service-price">{service.price}</div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-services">
              <p>Информация об услугах временно недоступна</p>
            </div>
          )}
        </div>
      </div>

      {/* Итоговая сумма и кнопка записи */}
      <div className="services-footer">
        {selectedServices.length > 0 && (
          <div className="services-total">
            <span className="total-label">Выбрано услуг:</span>
            <span className="total-count">{selectedServices.length}</span>
            <span className="total-price">{totalPrice} руб.</span>
          </div>
        )}
        
        <button 
          className="service-btn book-btn"
          onClick={handleBookAppointment}
        >
          <span className="btn-icon">📅</span>
          <span className="btn-text">
            {selectedServices.length > 0 ? 'Записаться на выбранные услуги' : 'Записаться на консультацию'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default DoctorServicesPage;