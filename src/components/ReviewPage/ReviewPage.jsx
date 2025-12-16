// import React, { useState } from 'react';

// const ReviewPage = ({ onButtonClick, onBack }) => {
//   const [reviewType, setReviewType] = useState('services'); // 'services' или 'doctors'
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [detailedReview, setDetailedReview] = useState({
//     rating: 0,
//     selectedAspects: [],
//     comment: ''
//   });

//   // Данные врачей
//   const doctors = [
//     {
//       id: 1,
//       name: "Магомедов Руслан Валерикович",
//       specialty: "Оториноларинголог",
//       photo: "🧑‍⚕️"
//     },
//     {
//       id: 2,
//       name: "Меньшова Татьяна Александровна",
//       specialty: "Педиатр",
//       photo: "👨‍⚕️"
//     },
//     {
//       id: 3,
//       name: "Куклина Анна Михайловна",
//       specialty: "Психиатр",
//       photo: "👩‍⚕️"
//     },
//     {
//       id: 4,
//       name: "Рауашде Карина Раедовна",
//       specialty: "Дерматолог",
//       photo: "🧑‍⚕️"
//     },
//     {
//       id: 5,
//       name: "Юсупова Чаманора Ашуралиевна",
//       specialty: "Офтальмолог",
//       photo: "👩‍⚕️"
//     },
//     {
//       id: 6,
//       name: "Суслов Игорь Михайлович",
//       specialty: "Стоматолог",
//       photo: "👨‍⚕️"
//     },
//     {
//       id: 6,
//       name: "Сиразов Зуфар Саубанович",
//       specialty: "Невролог",
//       photo: "👨‍⚕️"
//     }
//   ];

//   // Данные услуг
//   const services = [
//     {
//       id: 1,
//       name: "Медосмотры",
//       icon: "🩺"
//     },
//     {
//       id: 2,
//       name: "Лучевая диагностика",
//       icon: "📷"
//     },
//     {
//       id: 3,
//       name: "Лабораторная диагностика",
//       icon: "🔬"
//     },
//     {
//       id: 4,
//       name: "Check-up",
//       icon: "✅"
//     },
//     {
//       id: 5,
//       name: "Функциональная диагностика",
//       icon: "📈"
//     },
//     {
//       id: 6,
//       name: "Косметология",
//       icon: "💄"
//     }
//   ];

//   // Аспекты для оценки
//   const aspects = [
//     { id: 1, name: "Качество услуг", icon: "✨" },
//     { id: 2, name: "Быстрое обслуживание", icon: "⚡" },
//     { id: 3, name: "Чистота и комфорт", icon: "🧹" },
//     { id: 4, name: "Вежливость персонала", icon: "🙂" },
//     { id: 5, name: "Время ожидания", icon: "⏱️" },
//     { id: 6, name: "Стоимость / Качество", icon: "💰" }
//   ];

//   // Оценки звездами
//   const ratings = [1, 2, 3, 4, 5];

//   const handleRateDoctor = (doctor) => {
//     setSelectedCategory({ type: 'doctor', data: doctor });
//     setDetailedReview({
//       rating: 0,
//       selectedAspects: [],
//       comment: ''
//     });
//   };

//   const handleRateService = (service) => {
//     setSelectedCategory({ type: 'service', data: service });
//     setDetailedReview({
//       rating: 0,
//       selectedAspects: [],
//       comment: ''
//     });
//   };

//   const handleRatingSelect = (rating) => {
//     setDetailedReview(prev => ({ ...prev, rating }));
//   };

//   const handleAspectToggle = (aspectId) => {
//     setDetailedReview(prev => {
//       const isSelected = prev.selectedAspects.includes(aspectId);
//       if (isSelected) {
//         return {
//           ...prev,
//           selectedAspects: prev.selectedAspects.filter(id => id !== aspectId)
//         };
//       } else {
//         return {
//           ...prev,
//           selectedAspects: [...prev.selectedAspects, aspectId]
//         };
//       }
//     });
//   };

//   const handleCommentChange = (e) => {
//     setDetailedReview(prev => ({ ...prev, comment: e.target.value }));
//   };

//   const handleSubmitReview = () => {
//     if (detailedReview.rating === 0) {
//       alert('Пожалуйста, поставьте оценку');
//       return;
//     }

//     const aspectNames = aspects
//       .filter(aspect => detailedReview.selectedAspects.includes(aspect.id))
//       .map(aspect => aspect.name);

//     const message = selectedCategory.type === 'doctor' 
//       ? `Отзыв на врача ${selectedCategory.data.name}: Оценка ${detailedReview.rating} звезд. Понравилось: ${aspectNames.join(', ')}. Комментарий: ${detailedReview.comment || 'нет'}`
//       : `Отзыв на услугу "${selectedCategory.data.name}": Оценка ${detailedReview.rating} звезд. Понравилось: ${aspectNames.join(', ')}. Комментарий: ${detailedReview.comment || 'нет'}`;
    
//     onButtonClick(message);
//     setSelectedCategory(null);
//     setDetailedReview({
//       rating: 0,
//       selectedAspects: [],
//       comment: ''
//     });
//   };

//   const handleCloseModal = () => {
//     setSelectedCategory(null);
//     setDetailedReview({
//       rating: 0,
//       selectedAspects: [],
//       comment: ''
//     });
//   };

//   return (
//     <div className="review-page">
//       {/* Кнопка назад вверху */}
//       <div className="review-header">
//         <button className="service-btn back-btn" onClick={onBack}>
//           <span className="btn-icon">←</span>
//           <span className="btn-text">Назад</span>
//         </button>
//       </div>

//       {/* Плашка "Оцените нашу работу" */}
//       <div className="rating-header">
//         <h2>Оцените нашу работу</h2>
//         <p>Помогите нам стать лучше!</p>
//       </div>

//       {/* Переключатель Услуги/Врачи */}
//       <div className="review-switcher">
//         <button 
//           className={`switcher-btn ${reviewType === 'services' ? 'active' : ''}`}
//           onClick={() => setReviewType('services')}
//         >
//           {/* <span className="switcher-icon">🏥</span> */}
//           <span className="switcher-text">Услуги</span>
//         </button>
        
//         <button 
//           className={`switcher-btn ${reviewType === 'doctors' ? 'active' : ''}`}
//           onClick={() => setReviewType('doctors')}
//         >
//           {/* <span className="switcher-icon">👨‍⚕️</span> */}
//           <span className="switcher-text">Врачи</span>
//         </button>
//       </div>

//       {/* Модальное окно детальной оценки */}
//       {selectedCategory && (
//         <div className="detailed-rating-modal">
//           <div className="detailed-modal-content">
//             {/* Заголовок */}
//             <div className="detailed-modal-header">
//               <div className="modal-category">
//                 <div className="modal-icon">
//                   {selectedCategory.type === 'doctor' 
//                     ? selectedCategory.data.photo 
//                     : selectedCategory.data.icon}
//                 </div>
//                 <div className="modal-title">
//                   <h3>
//                     {selectedCategory.type === 'doctor' 
//                       ? selectedCategory.data.specialty 
//                       : selectedCategory.data.name}
//                   </h3>
//                   <p className="modal-subtitle">
//                     {selectedCategory.type === 'doctor' 
//                       ? selectedCategory.data.name 
//                       : "Оставить оценку"}
//                   </p>
//                 </div>
//               </div>
//               <button className="modal-close-btn" onClick={handleCloseModal}>
//                 ✕
//               </button>
//             </div>

//             {/* Оценка звездами */}
// <div className="detailed-rating-section">
//   <h4>Оцените качество приема</h4>
//   <div className="detailed-rating-stars">
//     {ratings.map((rating) => (
//       <button
//         key={rating}
//         className={`detailed-star-btn ${detailedReview.rating >= rating ? 'active' : ''}`}
//         onClick={() => handleRatingSelect(rating)}
//       >
//         <span className="star-icon">★</span> {/* Изменено с ⭐ на ★ */}
//         {/* <span className="star-number">{rating}</span> */}
//       </button>
//     ))}
//   </div>
// </div>

//             {/* Аспекты для оценки */}
//             <div className="aspects-section">
//               <h4>Что особенно вам понравилось?</h4>
//               <div className="aspects-grid">
//                 {aspects.map((aspect) => (
//                   <button
//                     key={aspect.id}
//                     className={`aspect-btn ${detailedReview.selectedAspects.includes(aspect.id) ? 'selected' : ''}`}
//                     onClick={() => handleAspectToggle(aspect.id)}
//                   >
//                     <span className="aspect-icon">{aspect.icon}</span>
//                     <span className="aspect-name">{aspect.name}</span>
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* Поле для комментария */}
//             <div className="comment-section">
//               <h4>Расскажите подробнее...</h4>
//               <textarea
//                 className="comment-input"
//                 placeholder="Поделитесь вашими впечатлениями..."
//                 value={detailedReview.comment}
//                 onChange={handleCommentChange}
//                 maxLength={500}
//                 rows={4}
//               />
//               <div className="comment-counter">
//                 {detailedReview.comment.length}/500 символов
//               </div>
//             </div>

//             {/* Кнопка отправки */}
//             <div className="modal-actions">
//               <button 
//                 className={`submit-review-btn ${detailedReview.rating === 0 ? 'disabled' : ''}`}
//                 onClick={handleSubmitReview}
//                 disabled={detailedReview.rating === 0}
//               >
//                 {/* <span className="submit-icon">✓</span> */}
//                 <span className="submit-text">Готово</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Список врачей */}
//       {reviewType === 'doctors' && !selectedCategory && (
//         <div className="doctors-list">
//           <div className="section-divider">
//             <h3>Выберите врача для оценки</h3>
//           </div>
          
//           <div className="doctors-grid">
//             {doctors.map((doctor) => (
//               <div 
//                 key={doctor.id} 
//                 className="doctor-card"
//                 onClick={() => handleRateDoctor(doctor)}
//               >
//                 <div className="doctor-photo">{doctor.photo}</div>
//                 <div className="doctor-info">
//                   <h4 className="doctor-specialty">{doctor.specialty}</h4>
//                   <p className="doctor-name">{doctor.name}</p>
//                   <div className="rate-button">Оставить оценку</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Список услуг */}
//       {reviewType === 'services' && !selectedCategory && (
//         <div className="services-list">
//           <div className="section-divider">
//             <h3>Выберите услугу для оценки</h3>
//           </div>
          
//           <div className="services-grid">
//             {services.map((service) => (
//               <div 
//                 key={service.id} 
//                 className="service-card"
//                 onClick={() => handleRateService(service)}
//               >
//                 <div className="service-icon">{service.icon}</div>
//                 <div className="service-info">
//                   <h4 className="service-name">{service.name}</h4>
//                   <div className="rate-button">Оставить оценку</div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       )}

//       {/* Футер страницы */}
//       <div className="review-footer">
//         <p className="review-note">
//           Ваш отзыв поможет нам улучшить качество услуг!
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ReviewPage;





import React, { useState } from 'react';

const ReviewPage = ({ onButtonClick, onBack }) => {
  const [reviewType, setReviewType] = useState('services'); // 'services' или 'doctors'
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [detailedReview, setDetailedReview] = useState({
    rating: 0,
    selectedAspects: [],
    comment: ''
  });

  // Данные врачей
  const doctors = [
    {
      id: 1,
      name: "Магомедов Руслан Валерикович",
      specialty: "Оториноларинголог",
      photo: "/doctors/doctor1.jpg"
    },
    {
      id: 2,
      name: "Меньшова Татьяна Александровна",
      specialty: "Педиатр",
      photo: "/doctors/doctor2.jpg"
    },
    {
      id: 3,
      name: "Куклина Анна Михайловна",
      specialty: "Психиатр",
      photo: "/doctors/doctor3.jpg"
    },
    {
      id: 4,
      name: "Рауашде Карина Раедовна",
      specialty: "Дерматолог",
      photo: "/doctors/doctor4.jpg"
    },
    {
      id: 5,
      name: "Юсупова Чаманора Ашуралиевна",
      specialty: "Офтальмолог",
      photo: "/doctors/doctor5.jpg"
    },
    {
      id: 6,
      name: "Суслов Игорь Михайлович",
      specialty: "Стоматолог",
      photo: "/doctors/doctor6.jpg"
    },
    {
      id: 7,
      name: "Сиразов Зуфар Саубанович",
      specialty: "Невролог",
      photo: "/doctors/doctor7.jpg"
    }
  ];

  // Данные услуг
  const services = [
    {
      id: 1,
      name: "Медосмотры",
      icon: "🩺"
    },
    {
      id: 2,
      name: "Лучевая диагностика",
      icon: "📷"
    },
    {
      id: 3,
      name: "Лабораторная диагностика",
      icon: "🔬"
    },
    {
      id: 4,
      name: "Check-up",
      icon: "✅"
    },
    {
      id: 5,
      name: "Функциональная диагностика",
      icon: "📈"
    },
    {
      id: 6,
      name: "Косметология",
      icon: "💄"
    }
  ];

  // Аспекты для оценки
  const aspects = [
    { id: 1, name: "Качество услуг", icon: "✨" },
    { id: 2, name: "Быстрое обслуживание", icon: "⚡" },
    { id: 3, name: "Чистота и комфорт", icon: "🧹" },
    { id: 4, name: "Вежливость персонала", icon: "🙂" },
    { id: 5, name: "Время ожидания", icon: "⏱️" },
    { id: 6, name: "Стоимость / Качество", icon: "💰" }
  ];

  // Оценки звездами
  const ratings = [1, 2, 3, 4, 5];

  const handleRateDoctor = (doctor) => {
    setSelectedCategory({ type: 'doctor', data: doctor });
    setDetailedReview({
      rating: 0,
      selectedAspects: [],
      comment: ''
    });
  };

  const handleRateService = (service) => {
    setSelectedCategory({ type: 'service', data: service });
    setDetailedReview({
      rating: 0,
      selectedAspects: [],
      comment: ''
    });
  };

  const handleRatingSelect = (rating) => {
    setDetailedReview(prev => ({ ...prev, rating }));
  };

  const handleAspectToggle = (aspectId) => {
    setDetailedReview(prev => {
      const isSelected = prev.selectedAspects.includes(aspectId);
      if (isSelected) {
        return {
          ...prev,
          selectedAspects: prev.selectedAspects.filter(id => id !== aspectId)
        };
      } else {
        return {
          ...prev,
          selectedAspects: [...prev.selectedAspects, aspectId]
        };
      }
    });
  };

  const handleCommentChange = (e) => {
    setDetailedReview(prev => ({ ...prev, comment: e.target.value }));
  };

  const handleSubmitReview = () => {
    if (detailedReview.rating === 0) {
      alert('Пожалуйста, поставьте оценку');
      return;
    }

    const aspectNames = aspects
      .filter(aspect => detailedReview.selectedAspects.includes(aspect.id))
      .map(aspect => aspect.name);

    const message = selectedCategory.type === 'doctor' 
      ? `Отзыв на врача ${selectedCategory.data.name}: Оценка ${detailedReview.rating} звезд. Понравилось: ${aspectNames.join(', ')}. Комментарий: ${detailedReview.comment || 'нет'}`
      : `Отзыв на услугу "${selectedCategory.data.name}": Оценка ${detailedReview.rating} звезд. Понравилось: ${aspectNames.join(', ')}. Комментарий: ${detailedReview.comment || 'нет'}`;
    
    onButtonClick(message);
    setSelectedCategory(null);
    setDetailedReview({
      rating: 0,
      selectedAspects: [],
      comment: ''
    });
  };

  const handleCloseModal = () => {
    setSelectedCategory(null);
    setDetailedReview({
      rating: 0,
      selectedAspects: [],
      comment: ''
    });
  };

  return (
    <div className="review-page">
      {/* Кнопка назад вверху */}
      <div className="review-header">
        <button className="service-btn back-btn" onClick={onBack}>
          <span className="btn-icon">←</span>
          <span className="btn-text">Назад</span>
        </button>
      </div>

      {/* Плашка "Оцените нашу работу" */}
      <div className="rating-header">
        <h2>Оцените нашу работу</h2>
        <p>Помогите нам стать лучше!</p>
      </div>

      {/* Переключатель Услуги/Врачи */}
      <div className="review-switcher">
        <button 
          className={`switcher-btn ${reviewType === 'services' ? 'active' : ''}`}
          onClick={() => setReviewType('services')}
        >
          <span className="switcher-text">Услуги</span>
        </button>
        
        <button 
          className={`switcher-btn ${reviewType === 'doctors' ? 'active' : ''}`}
          onClick={() => setReviewType('doctors')}
        >
          <span className="switcher-text">Врачи</span>
        </button>
      </div>

      {/* Модальное окно детальной оценки */}
      {selectedCategory && (
        <div className="detailed-rating-modal">
          <div className="detailed-modal-content">
            {/* Заголовок */}
            <div className="detailed-modal-header">
              <div className="modal-category">
                <div className="modal-icon">
                  {selectedCategory.type === 'doctor' 
                    ? <img src={selectedCategory.data.photo} alt={selectedCategory.data.name} className="doctor-photo-img" />
                    : selectedCategory.data.icon}
                </div>
                <div className="modal-title">
                  <h3>
                    {selectedCategory.type === 'doctor' 
                      ? selectedCategory.data.specialty 
                      : selectedCategory.data.name}
                  </h3>
                  <p className="modal-subtitle">
                    {selectedCategory.type === 'doctor' 
                      ? selectedCategory.data.name 
                      : "Оставить оценку"}
                  </p>
                </div>
              </div>
              <button className="modal-close-btn" onClick={handleCloseModal}>
                ✕
              </button>
            </div>

            {/* Оценка звездами */}
            <div className="detailed-rating-section">
              <h4>Оцените качество приема</h4>
              <div className="detailed-rating-stars">
                {ratings.map((rating) => (
                  <button
                    key={rating}
                    className={`detailed-star-btn ${detailedReview.rating >= rating ? 'active' : ''}`}
                    onClick={() => handleRatingSelect(rating)}
                  >
                    <span className="star-icon">★</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Аспекты для оценки */}
            <div className="aspects-section">
              <h4>Что особенно вам понравилось?</h4>
              <div className="aspects-grid">
                {aspects.map((aspect) => (
                  <button
                    key={aspect.id}
                    className={`aspect-btn ${detailedReview.selectedAspects.includes(aspect.id) ? 'selected' : ''}`}
                    onClick={() => handleAspectToggle(aspect.id)}
                  >
                    <span className="aspect-icon">{aspect.icon}</span>
                    <span className="aspect-name">{aspect.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Поле для комментария */}
            <div className="comment-section">
              <h4>Расскажите подробнее...</h4>
              <textarea
                className="comment-input"
                placeholder="Поделитесь вашими впечатлениями..."
                value={detailedReview.comment}
                onChange={handleCommentChange}
                maxLength={500}
                rows={4}
              />
              <div className="comment-counter">
                {detailedReview.comment.length}/500 символов
              </div>
            </div>

            {/* Кнопка отправки */}
            <div className="modal-actions">
              <button 
                className={`submit-review-btn ${detailedReview.rating === 0 ? 'disabled' : ''}`}
                onClick={handleSubmitReview}
                disabled={detailedReview.rating === 0}
              >
                <span className="submit-text">Готово</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Список врачей */}
      {reviewType === 'doctors' && !selectedCategory && (
        <div className="doctors-list">
          <div className="section-divider">
            <h3>Выберите врача для оценки</h3>
          </div>
          
          <div className="doctors-grid">
            {doctors.map((doctor) => (
              <div 
                key={doctor.id} 
                className="doctor-card"
                onClick={() => handleRateDoctor(doctor)}
              >
                <div className="doctor-photo">
                  <img src={doctor.photo} alt={doctor.name} className="doctor-photo-img" />
                </div>
                <div className="doctor-info">
                  <h4 className="doctor-specialty">{doctor.specialty}</h4>
                  <p className="doctor-name">{doctor.name}</p>
                  <div className="rate-button">Оставить оценку</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Список услуг */}
      {reviewType === 'services' && !selectedCategory && (
        <div className="services-list">
          <div className="section-divider">
            <h3>Выберите услугу для оценки</h3>
          </div>
          
          <div className="services-grid">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="service-card"
                onClick={() => handleRateService(service)}
              >
                <div className="service-icon">{service.icon}</div>
                <div className="service-info">
                  <h4 className="service-name">{service.name}</h4>
                  <div className="rate-button">Оставить оценку</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Футер страницы */}
      <div className="review-footer">
        <p className="review-note">
          Ваш отзыв поможет нам улучшить качество услуг!
        </p>
      </div>
    </div>
  );
};

export default ReviewPage;