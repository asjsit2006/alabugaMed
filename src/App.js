import React, { useEffect, useState } from 'react';
import './i18n';
import { useTranslation } from 'react-i18next';
import MainPage from './components/MainPage/MainPage';
import PricePage from './components/PricePage/PricePage';
import RadiologyPage from './components/RadiologyPage/RadiologyPage';
import CTPage from './components/CTPage/CTPage';
import XRayPage from './components/XRayPage/XRayPage';
import MRIPage from './components/MRIPage/MRIPage';
import LabPage from './components/LabPage/LabPage';
import MicroscopyPage from './components/MicroscopyPage/MicroscopyPage';
import MicroscopyUroPage from './components/MicroscopyUroPage/MicroscopyUroPage';
import ClinicalPage from './components/ClinicalPage/ClinicalPage';
import BloodPage from './components/BloodPage/BloodPage';
import BiochemistryPage from './components/BiochemistryPage/BiochemistryPage';
import CoagulationPage from './components/CoagulationPage/CoagulationPage';
import SerologyPage from './components/SerologyPage/SerologyPage';
import ExpressPage from './components/ExpressPage/ExpressPage';
import CytologyPage from './components/CytologyPage/CytologyPage';
import CheckupPage from './components/CheckupPage/CheckupPage';
import MaleHealthPage from './components/MaleHealthPage/MaleHealthPage';
import FemaleHealthPage from './components/FemaleHealthPage/FemaleHealthPage';
import CardioPreventionPage from './components/CardioPreventionPage/CardioPreventionPage';
import InfectionControlPage from './components/InfectionControlPage/InfectionControlPage';
import FunctionalPage from './components/FunctionalPage/FunctionalPage';
import CosmetologyPage from './components/CosmetologyPage/CosmetologyPage';
import RemovalPage from './components/RemovalPage/RemovalPage';
import PhototherapyPage from './components/PhototherapyPage/PhototherapyPage';
import VesselRemovalPage from './components/VesselRemovalPage/VesselRemovalPage';
import SkinResurfacingPage from './components/SkinResurfacingPage/SkinResurfacingPage';
import DoctorsPage from './components/DoctorsPage/DoctorsPage';
import FaqPage from './components/FaqPage/FaqPage';
import ReviewPage from './components/ReviewPage/ReviewPage';
import DoctorServicesPage from './components/DoctorServicesPage/DoctorServicesPage';
import HealthCheckPage from './components/HealthCheckPage/HealthCheckPage';
import './App.css';

function App() {
  const { i18n } = useTranslation();
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('main');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availableDates, setAvailableDates] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const tg = window.Telegram?.WebApp;

  // СПИСОК ЗАРЕГИСТРИРОВАННЫХ КНОПОК (НАВИГАЦИЯ)
  const registeredButtons = [
    'Расписание медосмотров',
    'Программы и стоимость медосмотров',
    'Главная',
    'На главную',
    'Назад',
    'Расписание',
    'Программы/Стоимость',
    'Цены и пакеты услуг',
    'Часы работы и записи',
    'На приём или обследование',
    'Записаться',
    'Запись на медосмотр'
  ];

  // Инициализация языка
  useEffect(() => {
    console.log('App инициализируется...');
    console.log('Текущий язык i18n:', i18n.language);
    console.log('localStorage i18nextLng:', localStorage.getItem('i18nextLng'));
    
    const savedLang = localStorage.getItem('i18nextLng');
    
    if (savedLang) {
      console.log('Используем сохраненный язык:', savedLang);
      i18n.changeLanguage(savedLang);
    } else if (tg?.initDataUnsafe?.user?.language_code) {
      const telegramLang = tg.initDataUnsafe.user.language_code;
      const langMap = { 'ru': 'ru', 'en': 'en', 'tt': 'tt', 'fr': 'fr', 'pt': 'pt', 'hi': 'hi' };
      const lang = langMap[telegramLang] || 'ru';
      console.log('Используем язык Telegram:', lang);
      i18n.changeLanguage(lang);
      localStorage.setItem('i18nextLng', lang);
    } else {
      console.log('Используем язык по умолчанию: ru');
      i18n.changeLanguage('ru');
    }
  }, [tg, i18n]);

  // Инициализация Telegram
  useEffect(() => {
    if (tg) {
      tg.expand();
      
      const userData = tg.initDataUnsafe?.user;
      if (userData) {
        setUser(userData);
      }

      if (currentPage === 'main') {
        tg.BackButton.hide();
      } else {
        tg.BackButton.show();
        tg.BackButton.onClick(() => {
          handleBack();
        });
      }

      return () => {
        tg.BackButton.offClick(() => {});
      };
    }
  }, [tg, currentPage]);

  // Инициализация доступных дат для календаря
  useEffect(() => {
    const today = new Date();
    const dates = [];
    
    dates.push({
      date: new Date(today),
      day: today.getDate(),
      month: today.getMonth(),
      year: today.getFullYear(),
      available: true,
      isWeekend: isWeekend(today),
      isToday: true
    });
    
    for (let i = 1; i <= 59; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      const isWeekendDay = isWeekend(date);
      const isAvailable = !(isWeekendDay && Math.random() < 0.5);
      
      dates.push({
        date,
        day: date.getDate(),
        month: date.getMonth(),
        year: date.getFullYear(),
        available: isAvailable,
        isWeekend: isWeekendDay,
        isToday: false
      });
    }
    
    setAvailableDates(dates);
  }, []);

  // ФУНКЦИЯ ПРОВЕРКИ: зарегистрирована ли кнопка
  const isButtonRegistered = (buttonName) => {
    if (!buttonName || buttonName === '') return false;
    
    // Проверяем точное совпадение
    if (registeredButtons.includes(buttonName)) {
      return true;
    }
    
    // Проверяем частичное совпадение для навигационных кнопок
    const navigationKeywords = [
      'расписание', 'программа', 'стоимость', 'главная', 'назад',
      'цена', 'услуг', 'работы', 'записи', 'записаться'
    ];
    
    const lowerName = buttonName.toLowerCase();
    for (let keyword of navigationKeywords) {
      if (lowerName.includes(keyword)) {
        return true;
      }
    }
    
    return false;
  };

  // ОСНОВНОЙ ОБРАБОТЧИК КЛИКОВ
  const handleButtonClick = (buttonName, price = '') => {
    console.log('Клик по кнопке:', buttonName, 'Цена:', price);
    
    // Если кнопка зарегистрирована (навигация) - показываем алерт
    if (isButtonRegistered(buttonName)) {
      const message = price ? `${buttonName} - ${price}` : buttonName;
      if (tg) {
        tg.showAlert(`Вы выбрали: ${message}`);
      } else {
        alert(`Вы выбрали: ${message}`);
      }
      return;
    }
    
    // Если кнопка НЕ зарегистрирована - это услуга, открываем календарь
    console.log('Незарегистрированная кнопка, открываем календарь для:', buttonName);
    setSelectedService({
      name: buttonName,
      price: price
    });
    setShowCalendarModal(true);
    setCurrentMonth(new Date());
    setSelectedDate(null);
  };

  // ФУНКЦИИ КАЛЕНДАРЯ
  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6;
  };

  const getCorrectDayOfWeek = (date) => {
    let day = date.getDay();
    return day === 0 ? 6 : day - 1;
  };

  const getWeekDays = () => {
    return ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  };

  const getMonthName = (monthIndex) => {
    const months = [
      'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
      'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
    ];
    return months[monthIndex];
  };

  const getDaysInMonth = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const days = [];
    
    const firstDayOffset = getCorrectDayOfWeek(firstDay);
    for (let i = 0; i < firstDayOffset; i++) {
      days.push(null);
    }
    
    const today = new Date();
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      const isToday = date.toDateString() === today.toDateString();
      
      const isAvailableDate = availableDates.find(ad => 
        ad.date.getDate() === date.getDate() && 
        ad.date.getMonth() === date.getMonth() && 
        ad.date.getFullYear() === date.getFullYear()
      );
      
      const available = isAvailableDate ? isAvailableDate.available : true;
      const isWeekendDay = isWeekend(date);
      
      days.push({
        date,
        day: i,
        month: month,
        year: year,
        available: available,
        isWeekend: isWeekendDay,
        isToday: isToday,
        isSelected: selectedDate && 
          selectedDate.date.getDate() === date.getDate() && 
          selectedDate.date.getMonth() === date.getMonth() && 
          selectedDate.date.getFullYear() === date.getFullYear()
      });
    }
    
    return days;
  };

  const handleDateSelect = (date) => {
    if (date && date.available) {
      setSelectedDate(date);
    } else if (date && !date.available) {
      setSelectedDate(null);
    }
  };

  const handleConfirmBooking = () => {
    if (selectedDate && selectedDate.available) {
      const formattedDate = `${selectedDate.date.getDate().toString().padStart(2, '0')}.${(selectedDate.date.getMonth() + 1).toString().padStart(2, '0')}.${selectedDate.date.getFullYear()}`;
      const dayOfWeek = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][selectedDate.date.getDay()];
      
      let message = `✅ Запись на услугу:\n${selectedService.name}`;
      if (selectedService.price) {
        message += `\n💰 Стоимость: ${selectedService.price}`;
      }
      message += `\n📅 Дата: ${formattedDate}`;
      message += `\n📆 День: ${dayOfWeek}`;
      
      if (tg) {
        tg.showAlert(message);
      } else {
        alert(message);
      }
      
      handleCloseCalendar();
    }
  };

  const handleCloseCalendar = () => {
    setShowCalendarModal(false);
    setSelectedService(null);
    setSelectedDate(null);
  };

  const goToPreviousMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() - 1);
    setCurrentMonth(newMonth);
  };

  const goToNextMonth = () => {
    const newMonth = new Date(currentMonth);
    newMonth.setMonth(currentMonth.getMonth() + 1);
    setCurrentMonth(newMonth);
  };

  const formatDate = (date) => {
    if (!date) return '';
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const year = date.getFullYear();
    const dayOfWeek = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][date.getDay()];
    return `${day}.${month}.${year} (${dayOfWeek})`;
  };

  // Навигация
  const handleOpenFaq = () => {
    setCurrentPage('faq');
  };

  const handleOpenReview = () => {
    setCurrentPage('review');
  };

  const handleOpenDoctorServices = (doctor) => {
    setSelectedDoctor(doctor);
    setCurrentPage('doctorServices');
  };

  const handleBackFromServices = () => {
    setCurrentPage('doctors');
  };

  const handleOpenPrice = () => {
    setCurrentPage('price');
  };

  const handleOpenRadiology = () => {
    setCurrentPage('radiology');
  };

  const handleOpenCT = () => {
    setCurrentPage('ct');
  };

  const handleOpenXRay = () => {
    setCurrentPage('xray');
  };

  const handleOpenMRI = () => {
    setCurrentPage('mri');
  };

  const handleOpenLab = () => {
    setCurrentPage('lab');
  };

  const handleOpenMicroscopy = () => {
    setCurrentPage('microscopy');
  };

  const handleOpenMicroscopyUro = () => {
    setCurrentPage('microscopyUro');
  };

  const handleOpenClinical = () => {
    setCurrentPage('clinical');
  };

  const handleOpenBlood = () => {
    setCurrentPage('blood');
  };

  const handleOpenBiochemistry = () => {
    setCurrentPage('biochemistry');
  };

  const handleOpenCoagulation = () => {
    setCurrentPage('coagulation');
  };

  const handleOpenSerology = () => {
    setCurrentPage('serology');
  };

  const handleOpenExpress = () => {
    setCurrentPage('express');
  };

  const handleOpenCytology = () => {
    setCurrentPage('cytology');
  };

  const handleOpenCheckup = () => {
    setCurrentPage('checkup');
  };

  const handleOpenMaleHealth = () => {
    setCurrentPage('maleHealth');
  };

  const handleOpenFemaleHealth = () => {
    setCurrentPage('femaleHealth');
  };

  const handleOpenCardioPrevention = () => {
    setCurrentPage('cardioPrevention');
  };

  const handleOpenInfectionControl = () => {
    setCurrentPage('infectionControl');
  };

  const handleOpenFunctional = () => {
    setCurrentPage('functional');
  };

  const handleOpenCosmetology = () => {
    setCurrentPage('cosmetology');
  };

  const handleOpenRemoval = () => {
    setCurrentPage('removal');
  };

  const handleOpenPhototherapy = () => {
    setCurrentPage('phototherapy');
  };

  const handleOpenVesselRemoval = () => {
    setCurrentPage('vesselRemoval');
  };

  const handleOpenSkinResurfacing = () => {
    setCurrentPage('skinResurfacing');
  };

  const handleOpenDoctors = () => {
    setCurrentPage('doctors');
  };

  const handleOpenHealthCheck = () => {
    setCurrentPage('healthCheck');
  };

  const handleBack = () => {
    if (currentPage === 'ct' || currentPage === 'xray' || currentPage === 'mri') {
      setCurrentPage('radiology');
    } else if (currentPage === 'microscopy' || currentPage === 'microscopyUro' || currentPage === 'clinical' || currentPage === 'blood' || currentPage === 'biochemistry' || currentPage === 'coagulation' || currentPage === 'serology' || currentPage === 'express' || currentPage === 'cytology') {
      setCurrentPage('lab');
    } else if (currentPage === 'maleHealth' || currentPage === 'femaleHealth' || currentPage === 'cardioPrevention' || currentPage === 'infectionControl') {
      setCurrentPage('checkup');
    } else if (currentPage === 'removal' || currentPage === 'phototherapy' || currentPage === 'vesselRemoval' || currentPage === 'skinResurfacing') {
      setCurrentPage('cosmetology');
    } else if (currentPage === 'functional' || currentPage === 'cosmetology' || currentPage === 'doctors') {
      setCurrentPage('price');
    } else if (currentPage === 'checkup') {
      setCurrentPage('price');
    } else if (currentPage === 'radiology' || currentPage === 'lab') {
      setCurrentPage('price');
    } else if (currentPage === 'price') {
      setCurrentPage('main');
    } else if (currentPage === 'faq') {
      setCurrentPage('main');
    } else if (currentPage === 'review') {
      setCurrentPage('main');
    } else if (currentPage === 'doctorServices') {
      setCurrentPage('doctors');
    } else if (currentPage === 'healthCheck') {
      setCurrentPage('main');
    }
  };

  const handleBackToRadiology = () => {
    setCurrentPage('radiology');
  };

  const handleBackToPrice = () => {
    setCurrentPage('price');
  };

  const handleBackToLab = () => {
    setCurrentPage('lab');
  };

  const handleBackToCheckup = () => {
    setCurrentPage('checkup');
  };

  const handleBackToCosmetology = () => {
    setCurrentPage('cosmetology');
  };

  return (
    <div className="App">
      <div className="container">
        {currentPage === 'main' && (
          <MainPage 
            onButtonClick={handleButtonClick}
            onOpenPrice={handleOpenPrice}
            onOpenFaq={handleOpenFaq}
            onOpenReview={handleOpenReview}
            user={user}
            onOpenRadiology={handleOpenRadiology}
            onOpenLab={handleOpenLab}
            onOpenCheckup={handleOpenCheckup}
            onOpenFunctional={handleOpenFunctional}
            onOpenCosmetology={handleOpenCosmetology}
            onOpenDoctors={handleOpenDoctors}
            onOpenCT={handleOpenCT}
            onOpenXRay={handleOpenXRay}
            onOpenMRI={handleOpenMRI}
            onOpenMaleHealth={handleOpenMaleHealth}
            onOpenFemaleHealth={handleOpenFemaleHealth}
            onOpenCardioPrevention={handleOpenCardioPrevention}
            onOpenInfectionControl={handleOpenInfectionControl}
            onOpenRemoval={handleOpenRemoval}
            onOpenPhototherapy={handleOpenPhototherapy}
            onOpenVesselRemoval={handleOpenVesselRemoval}
            onOpenSkinResurfacing={handleOpenSkinResurfacing}
            onOpenDoctorServices={handleOpenDoctorServices}
            onOpenHealthCheck={handleOpenHealthCheck}
          />
        )}
        
        {currentPage === 'price' && (
          <PricePage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
            onOpenRadiology={handleOpenRadiology}
            onOpenLab={handleOpenLab}
            onOpenCheckup={handleOpenCheckup}
            onOpenFunctional={handleOpenFunctional}
            onOpenCosmetology={handleOpenCosmetology}
            onOpenDoctors={handleOpenDoctors}
          />
        )}
        
        {currentPage === 'radiology' && (
          <RadiologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
            onOpenCT={handleOpenCT}
            onOpenXRay={handleOpenXRay}
            onOpenMRI={handleOpenMRI}
          />
        )}

        {currentPage === 'faq' && (
          <FaqPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
          />
        )}

        {currentPage === 'review' && (
          <ReviewPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
          />
        )}

        {currentPage === 'doctorServices' && selectedDoctor && (
          <DoctorServicesPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackFromServices}
            doctor={selectedDoctor}
          />
        )}

        {currentPage === 'ct' && (
          <CTPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToRadiology}
          />
        )}

        {currentPage === 'xray' && (
          <XRayPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToRadiology}
          />
        )}

        {currentPage === 'mri' && (
          <MRIPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToRadiology}
          />
        )}

        {currentPage === 'lab' && (
          <LabPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
            onOpenMicroscopy={handleOpenMicroscopy}
            onOpenMicroscopyUro={handleOpenMicroscopyUro}
            onOpenClinical={handleOpenClinical}
            onOpenBlood={handleOpenBlood}
            onOpenBiochemistry={handleOpenBiochemistry}
            onOpenCoagulation={handleOpenCoagulation}
            onOpenSerology={handleOpenSerology}
            onOpenExpress={handleOpenExpress}
            onOpenCytology={handleOpenCytology}
          />
        )}

        {currentPage === 'microscopy' && (
          <MicroscopyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'microscopyUro' && (
          <MicroscopyUroPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'clinical' && (
          <ClinicalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'blood' && (
          <BloodPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'biochemistry' && (
          <BiochemistryPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'coagulation' && (
          <CoagulationPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'serology' && (
          <SerologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'express' && (
          <ExpressPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'cytology' && (
          <CytologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToLab}
          />
        )}

        {currentPage === 'checkup' && (
          <CheckupPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
            onOpenMaleHealth={handleOpenMaleHealth}
            onOpenFemaleHealth={handleOpenFemaleHealth}
            onOpenCardioPrevention={handleOpenCardioPrevention}
            onOpenInfectionControl={handleOpenInfectionControl}
          />
        )}

        {currentPage === 'maleHealth' && (
          <MaleHealthPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'femaleHealth' && (
          <FemaleHealthPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'cardioPrevention' && (
          <CardioPreventionPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'infectionControl' && (
          <InfectionControlPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCheckup}
          />
        )}

        {currentPage === 'functional' && (
          <FunctionalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
          />
        )}

        {currentPage === 'cosmetology' && (
          <CosmetologyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToPrice}
            onOpenRemoval={handleOpenRemoval}
            onOpenPhototherapy={handleOpenPhototherapy}
            onOpenVesselRemoval={handleOpenVesselRemoval}
            onOpenSkinResurfacing={handleOpenSkinResurfacing}
          />
        )}

        {currentPage === 'removal' && (
          <RemovalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'phototherapy' && (
          <PhototherapyPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'vesselRemoval' && (
          <VesselRemovalPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'skinResurfacing' && (
          <SkinResurfacingPage 
            onButtonClick={handleButtonClick}
            onBack={handleBackToCosmetology}
          />
        )}

        {currentPage === 'doctors' && (
          <DoctorsPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
            onOpenDoctorServices={handleOpenDoctorServices}
          />
        )}

        {currentPage === 'healthCheck' && (
          <HealthCheckPage 
            onButtonClick={handleButtonClick}
            onBack={handleBack}
          />
        )}
      </div>

      {/* МОДАЛЬНОЕ ОКНО КАЛЕНДАРЯ */}
      {showCalendarModal && (
        <div className="calendar-modal-overlay" onClick={handleCloseCalendar}>
          <div className="calendar-modal" onClick={(e) => e.stopPropagation()}>
            <div className="calendar-modal-header">
              <h3>
                {selectedService?.name || 'Выберите дату записи'}
                {selectedService?.price && (
                  <span className="service-price"> - {selectedService.price}</span>
                )}
              </h3>
              <button className="modal-close-btn" onClick={handleCloseCalendar}>
                ✕
              </button>
            </div>

            <div className="selected-date-display">
              {selectedDate ? (
                <>
                  <div className="selected-date-label">Выбранная дата:</div>
                  <div className="selected-date-value">
                    {formatDate(selectedDate.date)}
                  </div>
                </>
              ) : (
                <div className="no-date-selected">
                  Выберите дату для записи на {selectedService?.name?.toLowerCase() || 'услугу'}
                </div>
              )}
            </div>

            <div className="calendar-container">
              <div className="calendar-navigation">
                <button className="nav-btn prev-btn" onClick={goToPreviousMonth}>
                  ←
                </button>
                <div className="current-month">
                  {getMonthName(currentMonth.getMonth())} {currentMonth.getFullYear()}
                </div>
                <button className="nav-btn next-btn" onClick={goToNextMonth}>
                  →
                </button>
              </div>

              <div className="week-days">
                {getWeekDays().map((day, index) => (
                  <div key={index} className="week-day">{day}</div>
                ))}
              </div>

              <div className="calendar-days">
                {getDaysInMonth().map((day, index) => {
                  if (!day) {
                    return <div key={index} className="calendar-day empty"></div>;
                  }

                  return (
                    <button
                      key={index}
                      className={`calendar-day ${day.available ? 'available' : 'unavailable'} ${day.isWeekend ? 'weekend' : ''} ${day.isToday ? 'today' : ''} ${day.isSelected ? 'selected' : ''}`}
                      onClick={() => handleDateSelect(day)}
                      disabled={!day.available}
                      title={!day.available ? 'Дата недоступна для записи' : 'Выбрать дату'}
                    >
                      <div className="day-number">{day.day}</div>
                      {day.isToday && <div className="today-indicator">•</div>}
                      {day.available && <div className="available-indicator"></div>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="calendar-info">
              <div className="info-item">
                <div className="info-color available"></div>
                <span>Доступные даты</span>
              </div>
              <div className="info-item">
                <div className="info-color unavailable"></div>
                <span>Недоступные даты</span>
              </div>
              <div className="info-item">
                <div className="info-color today"></div>
                <span>Сегодня</span>
              </div>
            </div>

            <div className="calendar-actions">
              <button
                className="confirm-btn"
                onClick={handleConfirmBooking}
                disabled={!selectedDate}
              >
                {selectedDate 
                  ? `Записаться на ${formatDate(selectedDate.date)}` 
                  : 'Записаться на выбранную дату'
                }
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;