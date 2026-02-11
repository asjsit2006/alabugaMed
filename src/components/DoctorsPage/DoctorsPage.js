import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const DoctorsPage = ({ onButtonClick, onBack, onOpenDoctorServices }) => {
  const { t } = useTranslation();
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [visibleCount, setVisibleCount] = useState(7);

  const doctorCardBackground = "/backgrounds/background.png";

  const doctors = [
    {
      id: 1,
      specialty: t('doctorsPage.doctors.ent.specialty'),
      name: t('doctorsPage.doctors.ent.name'),
      photo: "/doctors/doctor1.jpg",
      schedule: t('doctorsPage.doctors.ent.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.ent.description')
    },
    {
      id: 2,
      specialty: t('doctorsPage.doctors.pediatrician.specialty'),
      name: t('doctorsPage.doctors.pediatrician.name'),
      photo: "/doctors/doctor2.jpg",
      schedule: t('doctorsPage.doctors.pediatrician.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.pediatrician.description')
    },
    {
      id: 3,
      specialty: t('doctorsPage.doctors.psychiatrist.specialty'),
      name: t('doctorsPage.doctors.psychiatrist.name'),
      photo: "/doctors/doctor3.jpg",
      schedule: t('doctorsPage.doctors.psychiatrist.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.psychiatrist.description')
    },
    {
      id: 4,
      specialty: t('doctorsPage.doctors.dermatologist.specialty'),
      name: t('doctorsPage.doctors.dermatologist.name'),
      photo: "/doctors/doctor4.jpg",
      schedule: t('doctorsPage.doctors.dermatologist.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.dermatologist.description')
    },
    {
      id: 5,
      specialty: t('doctorsPage.doctors.ophthalmologist.specialty'),
      name: t('doctorsPage.doctors.ophthalmologist.name'),
      photo: "/doctors/doctor5.jpg",
      schedule: t('doctorsPage.doctors.ophthalmologist.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.ophthalmologist.description')
    },
    {
      id: 6,
      specialty: t('doctorsPage.doctors.dentist.specialty'),
      name: t('doctorsPage.doctors.dentist.name'),
      photo: "/doctors/doctor6.jpg",
      schedule: t('doctorsPage.doctors.dentist.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.dentist.description')
    },
    {
      id: 7,
      specialty: t('doctorsPage.doctors.neurologist.specialty'),
      name: t('doctorsPage.doctors.neurologist.name'),
      photo: "/doctors/doctor7.jpg",
      schedule: t('doctorsPage.doctors.neurologist.schedule', { returnObjects: true }),
      description: t('doctorsPage.doctors.neurologist.description')
    },
  ];

  const handleSelectDoctor = (doctor) => {
    setSelectedDoctor(doctor);
    setVisibleCount(2);
  };

  const handleBackToList = () => {
    setSelectedDoctor(null);
    setVisibleCount(7);
  };

  const handleBookDoctor = (doctor) => {
    onOpenDoctorServices(doctor);
  };

  if (selectedDoctor) {
    return (
      <div className="doctors-page">
        <header className="header">
          <div className="clinic-logo">
            <div className="logo-icon">👨‍⚕️</div>
            <h1>{t('doctorsPage.title')}</h1>
          </div>
          
          <div className="user-greeting">
            <p>{t('doctorsPage.doctorInfo')}</p>
          </div>
        </header>

        <div className="doctors-navigation" style={{ marginBottom: '20px' }}>
          <button className="service-btn back-btn" onClick={handleBackToList}>
            <span className="btn-icon">←</span>
            <span className="btn-text">{t('doctorsPage.backToList')}</span>
          </button>
        </div>

        <main className="main-content">
          <div className="welcome-section">
            <h2>{selectedDoctor.specialty}</h2>
            <p className="subtitle">{selectedDoctor.name}</p>
          </div>

          <div className="doctors-list-container">
            <div 
              className="doctor-card-detailed"
              style={{
                backgroundImage: `url(${doctorCardBackground})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              <div className="doctor-card-content">
                <div className="doctor-photo-container">
                  <div className="doctor-photo-frame">
                    <img 
                      src={selectedDoctor.photo} 
                      alt={t('doctorsPage.photoAlt', { name: selectedDoctor.name })}
                      className="doctor-photo-img"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.parentElement.innerHTML = 
                          `<div class="doctor-photo-fallback">${selectedDoctor.specialty.substring(0, 2)}</div>`;
                      }}
                    />
                  </div>
                </div>
                
                <div className="doctor-main-info">
                  <h3 className="doctor-specialty-large">{selectedDoctor.specialty}</h3>
                  <p className="doctor-name-large">{selectedDoctor.name}</p>
                  
                  <button 
                    className="book-doctor-btn"
                    onClick={() => handleBookDoctor(selectedDoctor)}
                  >
                    <span className="book-icon">📅</span>
                    <span className="book-text">{t('doctorsPage.bookAppointment')}</span>
                  </button>
                </div>

                <div className="doctor-schedule">
                  <h4 className="schedule-title">{t('doctorsPage.scheduleTitle')}</h4>
                  <ul className="schedule-list">
                    {Array.isArray(selectedDoctor.schedule) ? 
                      selectedDoctor.schedule.map((time, index) => (
                        <li key={index} className="schedule-item">{time}</li>
                      )) : null}
                  </ul>
                </div>

                <div className="doctor-description">
                  <h4 className="description-title">{t('doctorsPage.aboutDoctor')}</h4>
                  <p className="description-text">{selectedDoctor.description}</p>
                </div>
              </div>
            </div>
          </div>
        </main>

        <div className="doctors-footer">
          <button className="service-btn back-btn" onClick={onBack}>
            <span className="btn-icon">←</span>
            <span className="btn-text">{t('doctorsPage.backToMain')}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="doctors-page">
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">👨‍⚕️</div>
          <h1>{t('doctorsPage.title')}</h1>
        </div>
        
        <div className="user-greeting">
          <p>{t('doctorsPage.subtitle')}</p>
        </div>
      </header>

      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('doctorsPage.ourSpecialists')}</h2>
          <p className="subtitle">{t('doctorsPage.chooseDoctor')}</p>
        </div>

        <div className="doctors-list-simple">
          {doctors.map((doctor) => (
            <div 
              key={doctor.id} 
              className="doctor-card-simple"
              onClick={() => handleSelectDoctor(doctor)}
            >
              <div className="doctor-card-simple-content">
                <div className="doctor-photo-simple">
                  <img 
                    src={doctor.photo} 
                    alt={t('doctorsPage.photoAlt', { name: doctor.name })}
                    className="doctor-photo-img-simple"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = 
                        `<div class="doctor-photo-fallback-simple">${doctor.specialty.substring(0, 1)}</div>`;
                    }}
                  />
                </div>
                <div className="doctor-info-simple">
                  <h3 className="doctor-specialty-simple">{doctor.specialty}</h3>
                  <p className="doctor-name-simple">{doctor.name}</p>
                </div>
                <div className="doctor-arrow">→</div>
              </div>
            </div>
          ))}
        </div>

        <div className="doctors-footer">
          <button className="service-btn back-btn" onClick={onBack}>
            <span className="btn-icon">←</span>
            <span className="btn-text">{t('doctorsPage.backToMain')}</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default DoctorsPage;