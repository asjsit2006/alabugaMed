import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const ReviewPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  const [reviewType, setReviewType] = useState('services');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [detailedReview, setDetailedReview] = useState({
    rating: 0,
    selectedAspects: [],
    comment: ''
  });

  const doctors = [
    {
      id: 1,
      name: t('doctorsPage.doctors.ent.name'),
      specialty: t('doctorsPage.doctors.ent.specialty'),
      photo: "/doctors/doctor1.jpg"
    },
    {
      id: 2,
      name: t('doctorsPage.doctors.pediatrician.name'),
      specialty: t('doctorsPage.doctors.pediatrician.specialty'),
      photo: "/doctors/doctor2.jpg"
    },
    {
      id: 3,
      name: t('doctorsPage.doctors.psychiatrist.name'),
      specialty: t('doctorsPage.doctors.psychiatrist.specialty'),
      photo: "/doctors/doctor3.jpg"
    },
    {
      id: 4,
      name: t('doctorsPage.doctors.dermatologist.name'),
      specialty: t('doctorsPage.doctors.dermatologist.specialty'),
      photo: "/doctors/doctor4.jpg"
    },
    {
      id: 5,
      name: t('doctorsPage.doctors.ophthalmologist.name'),
      specialty: t('doctorsPage.doctors.ophthalmologist.specialty'),
      photo: "/doctors/doctor5.jpg"
    },
    {
      id: 6,
      name: t('doctorsPage.doctors.dentist.name'),
      specialty: t('doctorsPage.doctors.dentist.specialty'),
      photo: "/doctors/doctor6.jpg"
    },
    {
      id: 7,
      name: t('doctorsPage.doctors.neurologist.name'),
      specialty: t('doctorsPage.doctors.neurologist.specialty'),
      photo: "/doctors/doctor7.jpg"
    }
  ];

  const services = [
    {
      id: 1,
      name: t('reviewPage.services.medicalExams'),
      icon: "/icons/doctors.png"
    },
    {
      id: 2,
      name: t('reviewPage.services.radiology'),
      icon: "/icons/phototherapy.png"
    },
    {
      id: 3,
      name: t('reviewPage.services.labDiagnostics'),
      icon: "/icons/lab.png"
    },
    {
      id: 4,
      name: t('reviewPage.services.checkup'),
      icon: "/icons/checkup.png"
    },
    {
      id: 5,
      name: t('reviewPage.services.functionalDiagnostics'),
      icon: "/icons/functional.png"
    },
    {
      id: 6,
      name: t('reviewPage.services.cosmetology'),
      icon: "/icons/cosmetology.png"
    }
  ];

  const aspects = [
    { id: 1, name: t('reviewPage.aspects.quality'), icon: "/icons/quality.png" },
    { id: 2, name: t('reviewPage.aspects.speed'), icon: "/icons/speed.png" },
    { id: 3, name: t('reviewPage.aspects.cleanliness'), icon: "/icons/clean.png" },
    { id: 4, name: t('reviewPage.aspects.politeness'), icon: "/icons/politeness.png" },
    { id: 5, name: t('reviewPage.aspects.waitingTime'), icon: "/icons/waiting.png" },
    { id: 6, name: t('reviewPage.aspects.value'), icon: "/icons/value.png" }
  ];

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
      alert(t('reviewPage.alerts.ratingRequired'));
      return;
    }

    const aspectNames = aspects
      .filter(aspect => detailedReview.selectedAspects.includes(aspect.id))
      .map(aspect => aspect.name);

    const message = selectedCategory.type === 'doctor' 
      ? t('reviewPage.messages.doctorReview', {
          doctorName: selectedCategory.data.name,
          rating: detailedReview.rating,
          aspects: aspectNames.join(', '),
          comment: detailedReview.comment || t('reviewPage.messages.noComment')
        })
      : t('reviewPage.messages.serviceReview', {
          serviceName: selectedCategory.data.name,
          rating: detailedReview.rating,
          aspects: aspectNames.join(', '),
          comment: detailedReview.comment || t('reviewPage.messages.noComment')
        });
    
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
      <div className="review-header">
        <button className="service-btn back-btn" onClick={onBack}>
          <span className="btn-icon">
            <img src="/icons/back.png" alt={t('reviewPage.back')} width="20" height="20" />
          </span>
          <span className="btn-text">{t('reviewPage.back')}</span>
        </button>
      </div>

      <div className="rating-header">
        <h2>{t('reviewPage.title')}</h2>
        <p>{t('reviewPage.subtitle')}</p>
      </div>

      <div className="review-switcher">
        <button 
          className={`switcher-btn ${reviewType === 'services' ? 'active' : ''}`}
          onClick={() => setReviewType('services')}
        >
          <span className="switcher-text">{t('reviewPage.switcher.services')}</span>
        </button>
        
        <button 
          className={`switcher-btn ${reviewType === 'doctors' ? 'active' : ''}`}
          onClick={() => setReviewType('doctors')}
        >
          <span className="switcher-text">{t('reviewPage.switcher.doctors')}</span>
        </button>
      </div>

      {selectedCategory && (
        <div className="detailed-rating-modal">
          <div className="detailed-modal-content">
            <div className="detailed-modal-header">
              <div className="modal-category">
                <div className="modal-icon">
                  {selectedCategory.type === 'doctor' 
                    ? <img src={selectedCategory.data.photo} alt={selectedCategory.data.name} className="doctor-photo-img" />
                    : <img src={selectedCategory.data.icon} alt={selectedCategory.data.name} width="40" height="40" />}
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
                      : t('reviewPage.modal.leaveRating')}
                  </p>
                </div>
              </div>
              <button className="modal-close-btn" onClick={handleCloseModal}>
                ✕
              </button>
            </div>

            <div className="detailed-rating-section">
              <h4>{t('reviewPage.modal.rateQuality')}</h4>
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

            <div className="aspects-section">
              <h4>{t('reviewPage.modal.whatLiked')}</h4>
              <div className="aspects-grid">
                {aspects.map((aspect) => (
                  <button
                    key={aspect.id}
                    className={`aspect-btn ${detailedReview.selectedAspects.includes(aspect.id) ? 'selected' : ''}`}
                    onClick={() => handleAspectToggle(aspect.id)}
                  >
                    <span className="aspect-icon">
                      <img src={aspect.icon} alt={aspect.name} width="20" height="20" />
                    </span>
                    <span className="aspect-name">{aspect.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="comment-section">
              <h4>{t('reviewPage.modal.shareExperience')}</h4>
              <textarea
                className="comment-input"
                placeholder={t('reviewPage.modal.commentPlaceholder')}
                value={detailedReview.comment}
                onChange={handleCommentChange}
                maxLength={500}
                rows={4}
              />
              <div className="comment-counter">
                {detailedReview.comment.length}/500 {t('reviewPage.modal.characters')}
              </div>
            </div>

            <div className="modal-actions">
              <button 
                className={`submit-review-btn ${detailedReview.rating === 0 ? 'disabled' : ''}`}
                onClick={handleSubmitReview}
                disabled={detailedReview.rating === 0}
              >
                <span className="submit-text">{t('reviewPage.modal.submit')}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {reviewType === 'doctors' && !selectedCategory && (
        <div className="doctors-list">
          <div className="section-divider">
            <h3>{t('reviewPage.doctorList.title')}</h3>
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
                  <div className="rate-button">{t('reviewPage.doctorList.rateButton')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {reviewType === 'services' && !selectedCategory && (
        <div className="services-list">
          <div className="section-divider">
            <h3>{t('reviewPage.serviceList.title')}</h3>
          </div>
          
          <div className="services-grid">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="service-card"
                onClick={() => handleRateService(service)}
              >
                <div className="service-icon">
                  <img src={service.icon} alt={service.name} width="40" height="40" />
                </div>
                <div className="service-info">
                  <h4 className="service-name">{service.name}</h4>
                  <div className="rate-button">{t('reviewPage.serviceList.rateButton')}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="review-footer">
        <p className="review-note">
          {t('reviewPage.footer.note')}
        </p>
      </div>
    </div>
  );
};

export default ReviewPage;