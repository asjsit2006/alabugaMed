// // import React, { useState } from 'react';

// // const DoctorServicesPage = ({ onButtonClick, onBack, doctor }) => {
// //   const [selectedServices, setSelectedServices] = useState([]);

// //   // Услуги оториноларинголога (пример)
// //   const services = [
// //     { id: 1, name: 'Анемизация слизистой носа (инфильтрационная)', price: '800 руб.' },
// //     { id: 2, name: 'Введение лекарственных препаратов в барабанную полость транстимпанально', price: '500 руб.' },
// //     { id: 3, name: 'Вскрытие паратонзиллярного абсцесса', price: '2500 руб.' },
// //     { id: 4, name: 'Иссечение синехий и атрезий носа', price: '4000 руб.' },
// //     { id: 5, name: 'Ларингоскопия (с использованием эндоскопической техники)', price: '1500 руб.' },
// //     { id: 6, name: 'Механическая остановка кровотечения (передняя и задняя тампонада носа)', price: '2500 руб.' },
// //     { id: 7, name: 'Парацентез', price: '3000 руб.' },
// //     { id: 8, name: 'Прием врача-оториноларинголога первичный (с использованием видеоэндоскопической техники)', price: '2500 руб.' },
// //     { id: 9, name: 'Прием врача-оториноларинголога повторный (с использованием видеоэндоскопической техники)', price: '2000 руб.' },
// //     { id: 10, name: 'Промывание околоносовых пазух и носа методом вакуумного перемещения (Кукушка)', price: '1200 руб.' },
// //     { id: 11, name: 'Пункция околоносовых пазух', price: '1500 руб.' },
// //     { id: 12, name: 'Тональная аудиометрия', price: '1500 руб.' },
// //     { id: 13, name: 'Удаление инородного тела носа', price: '1500 руб.' },
// //     { id: 14, name: 'Удаление полипов носовых ходов (1 ед.)', price: '3000 руб.' },
// //     { id: 15, name: 'Удаление ушной серы (серной пробки) с 2 сторон', price: '1500 руб.' },
// //     { id: 16, name: 'Анемизация слизистой носа (аппликационная)', price: '500 руб.' },
// //     { id: 17, name: 'Введение лекарственных препаратов в наружный слуховой проход', price: '500 руб.' }
// //   ];

// //   const toggleService = (serviceId) => {
// //     if (selectedServices.includes(serviceId)) {
// //       setSelectedServices(selectedServices.filter(id => id !== serviceId));
// //     } else {
// //       setSelectedServices([...selectedServices, serviceId]);
// //     }
// //   };

// //   const handleBookAppointment = () => {
// //     const selectedServiceNames = services
// //       .filter(service => selectedServices.includes(service.id))
// //       .map(service => `${service.name} - ${service.price}`);
    
// //     if (selectedServiceNames.length > 0) {
// //       onButtonClick(`Запись к ${doctor.name}: ${selectedServiceNames.join('; ')}`);
// //     } else {
// //       onButtonClick(`Запись на консультацию к ${doctor.name}`);
// //     }
// //   };

// //   const totalPrice = services
// //     .filter(service => selectedServices.includes(service.id))
// //     .reduce((sum, service) => sum + parseInt(service.price), 0);

// //   return (
// //     <div className="doctor-services-page">
// //       {/* Кнопка назад */}
// //       <div className="services-header">
// //         <button className="service-btn back-btn" onClick={onBack}>
// //           <span className="btn-icon">←</span>
// //           <span className="btn-text">Назад к врачам</span>
// //         </button>
// //       </div>

// //       {/* Заголовок врача */}
// //       <div className="doctor-services-header">
// //         <div className="doctor-services-icon">👂</div>
// //         <div className="doctor-services-title">
// //           <h2>{doctor.specialty.toUpperCase()}</h2>
// //           <p className="doctor-full-name">{doctor.name}</p>
// //         </div>
// //       </div>

// //       {/* Список услуг */}
// //       <div className="services-list-section">
// //         <div className="section-divider">
// //           <h3>Услуги врача</h3>
// //           <p>Выберите нужные услуги</p>
// //         </div>

// //         <div className="services-scroll-container">
// //           {services.map((service) => (
// //             <div 
// //               key={service.id}
// //               className={`service-item ${selectedServices.includes(service.id) ? 'selected' : ''}`}
// //               onClick={() => toggleService(service.id)}
// //             >
// //               <div className="service-checkbox">
// //                 {selectedServices.includes(service.id) ? '✓' : ''}
// //               </div>
// //               <div className="service-details">
// //                 <h4 className="service-item-name">{service.name}</h4>
// //                 <div className="service-price">{service.price}</div>
// //               </div>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Итоговая сумма и кнопка записи */}
// //       <div className="services-footer">
// //         {selectedServices.length > 0 && (
// //           <div className="services-total">
// //             <span className="total-label">Выбрано услуг:</span>
// //             <span className="total-count">{selectedServices.length}</span>
// //             <span className="total-price">{totalPrice} руб.</span>
// //           </div>
// //         )}
        
// //         <button 
// //           className="service-btn book-btn"
// //           onClick={handleBookAppointment}
// //         >
// //           <span className="btn-icon">📅</span>
// //           <span className="btn-text">
// //             {selectedServices.length > 0 ? 'Записаться на выбранные услуги' : 'Записаться на консультацию'}
// //           </span>
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DoctorServicesPage;



// import React, { useState } from 'react';

// const DoctorServicesPage = ({ onButtonClick, onBack, doctor }) => {
//   const [selectedServices, setSelectedServices] = useState([]);

//   // Услуги для разных врачей
//   const servicesBySpecialty = {
//     "Оториноларинголог": [
//       { id: 1, name: 'Прием врача-оториноларинголога первичный (с видеоэндоскопией)', price: '2500 руб.' },
//       { id: 2, name: 'Прием врача-оториноларинголога повторный (с видеоэндоскопией)', price: '2000 руб.' },
//       { id: 3, name: 'Эндоскопическое исследование ЛОР-органов', price: '1800 руб.' },
//       { id: 4, name: 'Промывание околоносовых пазух (Кукушка)', price: '1200 руб.' },
//       { id: 5, name: 'Удаление серных пробок', price: '1500 руб.' },
//       { id: 6, name: 'Введение лекарственных препаратов в барабанную полость', price: '500 руб.' },
//       { id: 7, name: 'Тональная аудиометрия', price: '1500 руб.' },
//       { id: 8, name: 'Удаление инородного тела из носа или уха', price: '2000 руб.' },
//       { id: 9, name: 'Пункция околоносовых пазух', price: '2500 руб.' },
//       { id: 10, name: 'Удаление полипов носовых ходов', price: '3500 руб.' },
//       { id: 11, name: 'Вскрытие паратонзиллярного абсцесса', price: '3000 руб.' },
//       { id: 12, name: 'Анемизация слизистой носа', price: '800 руб.' }
//     ],
//     "Педиатр": [
//       { id: 1, name: 'Прием врача-педиатра первичный', price: '2000 руб.' },
//       { id: 2, name: 'Прием врача-педиатра повторный', price: '1500 руб.' },
//       { id: 3, name: 'Профилактический осмотр ребенка (0-1 год)', price: '2500 руб.' },
//       { id: 4, name: 'Профилактический осмотр ребенка (1-3 года)', price: '2200 руб.' },
//       { id: 5, name: 'Вакцинация (консультация + введение вакцины)', price: '1800 руб.' },
//       { id: 6, name: 'Составление индивидуального графика вакцинации', price: '1500 руб.' },
//       { id: 7, name: 'Консультация по питанию и развитию ребенка', price: '1700 руб.' },
//       { id: 8, name: 'Выдача справки в детский сад/школу', price: '1000 руб.' },
//       { id: 9, name: 'Лечение ОРВИ, простудных заболеваний', price: '1800 руб.' },
//       { id: 10, name: 'Консультация по грудному вскармливанию', price: '1600 руб.' },
//       { id: 11, name: 'Обучение родителей уходу за новорожденным', price: '2000 руб.' },
//       { id: 12, name: 'Экстренный вызов педиатра на дом', price: '3500 руб.' }
//     ],
//     "Психиатр": [
//       { id: 1, name: 'Прием врача-психиатра первичный', price: '3500 руб.' },
//       { id: 2, name: 'Прием врача-психиатра повторный', price: '2500 руб.' },
//       { id: 3, name: 'Психотерапевтический сеанс (50 мин)', price: '4000 руб.' },
//       { id: 4, name: 'Консультация по вопросам зависимостей', price: '3000 руб.' },
//       { id: 5, name: 'Диагностика депрессивных расстройств', price: '2800 руб.' },
//       { id: 6, name: 'Коррекция тревожных расстройств', price: '3200 руб.' },
//       { id: 7, name: 'Консультация для подростков', price: '3000 руб.' },
//       { id: 8, name: 'Семейная психотерапия', price: '4500 руб.' },
//       { id: 9, name: 'Подбор и коррекция медикаментозной терапии', price: '2500 руб.' },
//       { id: 10, name: 'Профосмотр для получения водительских прав', price: '2000 руб.' },
//       { id: 11, name: 'Психодиагностическое тестирование', price: '2200 руб.' },
//       { id: 12, name: 'Экстренная психологическая помощь', price: '5000 руб.' }
//     ],
//     "Дерматолог": [
//       { id: 1, name: 'Прием врача-дерматолога первичный', price: '2200 руб.' },
//       { id: 2, name: 'Прием врача-дерматолога повторный', price: '1800 руб.' },
//       { id: 3, name: 'Дерматоскопия (1 образование)', price: '800 руб.' },
//       { id: 4, name: 'Дерматоскопия (до 5 образований)', price: '2500 руб.' },
//       { id: 5, name: 'Удаление папиллом, бородавок (1 элемент)', price: '1200 руб.' },
//       { id: 6, name: 'Удаление родинок лазером (1 элемент)', price: '1800 руб.' },
//       { id: 7, name: 'Лечение акне (консультация + назначение терапии)', price: '2500 руб.' },
//       { id: 8, name: 'Биопсия кожи', price: '3500 руб.' },
//       { id: 9, name: 'Криодеструкция кожных образований', price: '1500 руб.' },
//       { id: 10, name: 'Лечение грибковых заболеваний кожи', price: '2000 руб.' },
//       { id: 11, name: 'Консультация по уходу за проблемной кожей', price: '1800 руб.' },
//       { id: 12, name: 'Лечение аллергодерматозов', price: '2200 руб.' }
//     ],
//     "Офтальмолог": [
//       { id: 1, name: 'Прием врача-офтальмолога первичный', price: '2000 руб.' },
//       { id: 2, name: 'Прием врача-офтальмолога повторный', price: '1500 руб.' },
//       { id: 3, name: 'Подбор простых очков', price: '800 руб.' },
//       { id: 4, name: 'Подбор сложных очков (прогрессивные, офисные)', price: '1500 руб.' },
//       { id: 5, name: 'Авторефрактометрия (компьютерная диагностика зрения)', price: '600 руб.' },
//       { id: 6, name: 'Измерение внутриглазного давления', price: '500 руб.' },
//       { id: 7, name: 'Осмотр глазного дна с узким зрачком', price: '900 руб.' },
//       { id: 8, name: 'Осмотр глазного дна с широким зрачком', price: '1200 руб.' },
//       { id: 9, name: 'УЗИ глаза', price: '1500 руб.' },
//       { id: 10, name: 'Удаление инородного тела с поверхности глаза', price: '1800 руб.' },
//       { id: 11, name: 'Промывание слезных путей', price: '1000 руб.' },
//       { id: 12, name: 'Консультация по контактным линзам', price: '1200 руб.' }
//     ],
//     "Стоматолог": [
//       { id: 1, name: 'Прием врача-стоматолога первичный (консультация)', price: '1000 руб.' },
//       { id: 2, name: 'Профессиональная гигиена полости рта', price: '3500 руб.' },
//       { id: 3, name: 'Лечение кариеса (1 поверхность)', price: '3500 руб.' },
//       { id: 4, name: 'Лечение кариеса (2 поверхности)', price: '4500 руб.' },
//       { id: 5, name: 'Эндодонтическое лечение (лечение каналов, 1 канал)', price: '3000 руб.' },
//       { id: 6, name: 'Постановка светоотверждаемой пломбы', price: '3000 руб.' },
//       { id: 7, name: 'Удаление зуба простое', price: '2500 руб.' },
//       { id: 8, name: 'Удаление зуба сложное', price: '4500 руб.' },
//       { id: 9, name: 'Рентгенография зуба (прицельный снимок)', price: '500 руб.' },
//       { id: 10, name: 'Отбеливание зубов ZOOM', price: '15000 руб.' },
//       { id: 11, name: 'Изготовление временной коронки', price: '2000 руб.' },
//       { id: 12, name: 'Снятие зубных отложений Air-Flow', price: '2500 руб.' }
//     ],
//     "Невролог": [
//       { id: 1, name: 'Прием врача-невролога первичный', price: '2500 руб.' },
//       { id: 2, name: 'Прием врача-невролога повторный', price: '2000 руб.' },
//       { id: 3, name: 'Неврологический осмотр с оценкой рефлексов', price: '1800 руб.' },
//       { id: 4, name: 'Консультация по головным болям (мигрени)', price: '2200 руб.' },
//       { id: 5, name: 'Лечение болей в спине и шее', price: '2500 руб.' },
//       { id: 6, name: 'Лечение невралгий', price: '2000 руб.' },
//       { id: 7, name: 'Реабилитация после инсульта', price: '3000 руб.' },
//       { id: 8, name: 'Лечение вегето-сосудистой дистонии', price: '2200 руб.' },
//       { id: 9, name: 'Консультация по нарушениям сна', price: '2000 руб.' },
//       { id: 10, name: 'Лечение головокружений', price: '2300 руб.' },
//       { id: 11, name: 'Блокада при болях в позвоночнике', price: '3500 руб.' },
//       { id: 12, name: 'Назначение и коррекция медикаментозной терапии', price: '2000 руб.' }
//     ]
//   };

//   // Выбираем услуги в зависимости от специальности врача
//   const services = servicesBySpecialty[doctor.specialty] || [];

//   const toggleService = (serviceId) => {
//     if (selectedServices.includes(serviceId)) {
//       setSelectedServices(selectedServices.filter(id => id !== serviceId));
//     } else {
//       setSelectedServices([...selectedServices, serviceId]);
//     }
//   };

//   const handleBookAppointment = () => {
//     const selectedServiceNames = services
//       .filter(service => selectedServices.includes(service.id))
//       .map(service => `${service.name} - ${service.price}`);
    
//     if (selectedServiceNames.length > 0) {
//       onButtonClick(`Запись к ${doctor.name}: ${selectedServiceNames.join('; ')}`);
//     } else {
//       onButtonClick(`Запись на консультацию к ${doctor.name}`);
//     }
//   };

//   const totalPrice = services
//     .filter(service => selectedServices.includes(service.id))
//     .reduce((sum, service) => sum + parseInt(service.price.replace(' руб.', '').replace(/\s/g, '')), 0);

//   return (
//     <div className="doctor-services-page">
//       {/* Кнопка назад */}
//       <div className="services-header">
//         <button className="service-btn back-btn" onClick={onBack}>
//           <span className="btn-icon">←</span>
//           <span className="btn-text">Назад к врачам</span>
//         </button>
//       </div>

//       {/* Заголовок врача */}
//       <div className="doctor-services-header">
//         <div className="doctor-services-icon">
//           {doctor.specialty === "Оториноларинголог" && "👂"}
//           {doctor.specialty === "Педиатр" && "👶"}
//           {doctor.specialty === "Психиатр" && "🧠"}
//           {doctor.specialty === "Дерматолог" && "🌸"}
//           {doctor.specialty === "Офтальмолог" && "👁️"}
//           {doctor.specialty === "Стоматолог" && "🦷"}
//           {doctor.specialty === "Невролог" && "⚡"}
//         </div>
//         <div className="doctor-services-title">
//           <h2>{doctor.specialty.toUpperCase()}</h2>
//           <p className="doctor-full-name">{doctor.name}</p>
//         </div>
//       </div>

//       {/* Список услуг */}
//       <div className="services-list-section">
//         <div className="section-divider">
//           <h3>Услуги врача</h3>
//           <p>Выберите нужные услуги</p>
//         </div>

//         <div className="services-scroll-container">
//           {services.length > 0 ? (
//             services.map((service) => (
//               <div 
//                 key={service.id}
//                 className={`service-item ${selectedServices.includes(service.id) ? 'selected' : ''}`}
//                 onClick={() => toggleService(service.id)}
//               >
//                 <div className="service-checkbox">
//                   {selectedServices.includes(service.id) ? '✓' : ''}
//                 </div>
//                 <div className="service-details">
//                   <h4 className="service-item-name">{service.name}</h4>
//                   <div className="service-price">{service.price}</div>
//                 </div>
//               </div>
//             ))
//           ) : (
//             <div className="no-services">
//               <p>Информация об услугах временно недоступна</p>
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Итоговая сумма и кнопка записи */}
//       <div className="services-footer">
//         {selectedServices.length > 0 && (
//           <div className="services-total">
//             <span className="total-label">Выбрано услуг:</span>
//             <span className="total-count">{selectedServices.length}</span>
//             <span className="total-price">{totalPrice} руб.</span>
//           </div>
//         )}
        
//         <button 
//           className="service-btn book-btn"
//           onClick={handleBookAppointment}
//         >
//           <span className="btn-icon">📅</span>
//           <span className="btn-text">
//             {selectedServices.length > 0 ? 'Записаться на выбранные услуги' : 'Записаться на консультацию'}
//           </span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default DoctorServicesPage;



import React, { useState } from 'react';

const DoctorServicesPage = ({ onButtonClick, onBack, doctor }) => {
  const [selectedServices, setSelectedServices] = useState([]);

  // Услуги для разных врачей
  const servicesBySpecialty = {
    "Оториноларинголог": [
      { id: 1, name: 'Прием врача-оториноларинголога первичный (с видеоэндоскопией)', price: '2500 руб.' },
      { id: 2, name: 'Прием врача-оториноларинголога повторный (с видеоэндоскопией)', price: '2000 руб.' },
      { id: 3, name: 'Эндоскопическое исследование ЛОР-органов', price: '1800 руб.' },
      { id: 4, name: 'Промывание околоносовых пазух (Кукушка)', price: '1200 руб.' },
      { id: 5, name: 'Удаление серных пробок', price: '1500 руб.' },
      { id: 6, name: 'Введение лекарственных препаратов в барабанную полость', price: '500 руб.' },
      { id: 7, name: 'Тональная аудиометрия', price: '1500 руб.' },
      { id: 8, name: 'Удаление инородного тела из носа или уха', price: '2000 руб.' },
      { id: 9, name: 'Пункция околоносовых пазух', price: '2500 руб.' },
      { id: 10, name: 'Удаление полипов носовых ходов', price: '3500 руб.' },
      { id: 11, name: 'Вскрытие паратонзиллярного абсцесса', price: '3000 руб.' },
      { id: 12, name: 'Анемизация слизистой носа', price: '800 руб.' }
    ],
    "Педиатр": [
      { id: 1, name: 'Прием врача-педиатра первичный', price: '2000 руб.' },
      { id: 2, name: 'Прием врача-педиатра повторный', price: '1500 руб.' },
      { id: 3, name: 'Профилактический осмотр ребенка (0-1 год)', price: '2500 руб.' },
      { id: 4, name: 'Профилактический осмотр ребенка (1-3 года)', price: '2200 руб.' },
      { id: 5, name: 'Вакцинация (консультация + введение вакцины)', price: '1800 руб.' },
      { id: 6, name: 'Составление индивидуального графика вакцинации', price: '1500 руб.' },
      { id: 7, name: 'Консультация по питанию и развитию ребенка', price: '1700 руб.' },
      { id: 8, name: 'Выдача справки в детский сад/школу', price: '1000 руб.' },
      { id: 9, name: 'Лечение ОРВИ, простудных заболеваний', price: '1800 руб.' },
      { id: 10, name: 'Консультация по грудному вскармливанию', price: '1600 руб.' },
      { id: 11, name: 'Обучение родителей уходу за новорожденным', price: '2000 руб.' },
      { id: 12, name: 'Экстренный вызов педиатра на дом', price: '3500 руб.' }
    ],
    "Психиатр": [
      { id: 1, name: 'Прием врача-психиатра первичный', price: '3500 руб.' },
      { id: 2, name: 'Прием врача-психиатра повторный', price: '2500 руб.' },
      { id: 3, name: 'Психотерапевтический сеанс (50 мин)', price: '4000 руб.' },
      { id: 4, name: 'Консультация по вопросам зависимостей', price: '3000 руб.' },
      { id: 5, name: 'Диагностика депрессивных расстройств', price: '2800 руб.' },
      { id: 6, name: 'Коррекция тревожных расстройств', price: '3200 руб.' },
      { id: 7, name: 'Консультация для подростков', price: '3000 руб.' },
      { id: 8, name: 'Семейная психотерапия', price: '4500 руб.' },
      { id: 9, name: 'Подбор и коррекция медикаментозной терапии', price: '2500 руб.' },
      { id: 10, name: 'Профосмотр для получения водительских прав', price: '2000 руб.' },
      { id: 11, name: 'Психодиагностическое тестирование', price: '2200 руб.' },
      { id: 12, name: 'Экстренная психологическая помощь', price: '5000 руб.' }
    ],
    "Дерматолог": [
      { id: 1, name: 'Прием врача-дерматолога первичный', price: '2200 руб.' },
      { id: 2, name: 'Прием врача-дерматолога повторный', price: '1800 руб.' },
      { id: 3, name: 'Дерматоскопия (1 образование)', price: '800 руб.' },
      { id: 4, name: 'Дерматоскопия (до 5 образований)', price: '2500 руб.' },
      { id: 5, name: 'Удаление папиллом, бородавок (1 элемент)', price: '1200 руб.' },
      { id: 6, name: 'Удаление родинок лазером (1 элемент)', price: '1800 руб.' },
      { id: 7, name: 'Лечение акне (консультация + назначение терапии)', price: '2500 руб.' },
      { id: 8, name: 'Биопсия кожи', price: '3500 руб.' },
      { id: 9, name: 'Криодеструкция кожных образований', price: '1500 руб.' },
      { id: 10, name: 'Лечение грибковых заболеваний кожи', price: '2000 руб.' },
      { id: 11, name: 'Консультация по уходу за проблемной кожей', price: '1800 руб.' },
      { id: 12, name: 'Лечение аллергодерматозов', price: '2200 руб.' }
    ],
    "Офтальмолог": [
      { id: 1, name: 'Прием врача-офтальмолога первичный', price: '2000 руб.' },
      { id: 2, name: 'Прием врача-офтальмолога повторный', price: '1500 руб.' },
      { id: 3, name: 'Подбор простых очков', price: '800 руб.' },
      { id: 4, name: 'Подбор сложных очков (прогрессивные, офисные)', price: '1500 руб.' },
      { id: 5, name: 'Авторефрактометрия (компьютерная диагностика зрения)', price: '600 руб.' },
      { id: 6, name: 'Измерение внутриглазного давления', price: '500 руб.' },
      { id: 7, name: 'Осмотр глазного дна с узким зрачком', price: '900 руб.' },
      { id: 8, name: 'Осмотр глазного дна с широким зрачком', price: '1200 руб.' },
      { id: 9, name: 'УЗИ глаза', price: '1500 руб.' },
      { id: 10, name: 'Удаление инородного тела с поверхности глаза', price: '1800 руб.' },
      { id: 11, name: 'Промывание слезных путей', price: '1000 руб.' },
      { id: 12, name: 'Консультация по контактным линзам', price: '1200 руб.' }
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
      { id: 12, name: 'Снятие зубных отложений Air-Flow', price: '2500 руб.' }
    ],
    "Невролог": [
      { id: 1, name: 'Прием врача-невролога первичный', price: '2500 руб.' },
      { id: 2, name: 'Прием врача-невролога повторный', price: '2000 руб.' },
      { id: 3, name: 'Неврологический осмотр с оценкой рефлексов', price: '1800 руб.' },
      { id: 4, name: 'Консультация по головным болям (мигрени)', price: '2200 руб.' },
      { id: 5, name: 'Лечение болей в спине и шее', price: '2500 руб.' },
      { id: 6, name: 'Лечение невралгий', price: '2000 руб.' },
      { id: 7, name: 'Реабилитация после инсульта', price: '3000 руб.' },
      { id: 8, name: 'Лечение вегето-сосудистой дистонии', price: '2200 руб.' },
      { id: 9, name: 'Консультация по нарушениям сна', price: '2000 руб.' },
      { id: 10, name: 'Лечение головокружений', price: '2300 руб.' },
      { id: 11, name: 'Блокада при болях в позвоночнике', price: '3500 руб.' },
      { id: 12, name: 'Назначение и коррекция медикаментозной терапии', price: '2000 руб.' }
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