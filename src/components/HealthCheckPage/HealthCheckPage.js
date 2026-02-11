import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

const HealthCheckPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availableDates, setAvailableDates] = useState([]);

  // Исправляем дни недели (Понедельник - 0)
  const getWeekDays = () => {
    return ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  };

  // Получаем правильный день недели для первого числа месяца
  const getCorrectDayOfWeek = (date) => {
    // В JavaScript: 0 - воскресенье, 1 - понедельник, ..., 6 - суббота
    let day = date.getDay(); // 0-6
    // Преобразуем: понедельник = 0, воскресенье = 6
    return day === 0 ? 6 : day - 1;
  };

  // Исправляем определение выходных
  const isWeekend = (date) => {
    const day = date.getDay();
    return day === 0 || day === 6; // 0 - воскресенье, 6 - суббота
  };

  // Инициализация доступных дат (следующие 60 дней)
  useEffect(() => {
    const today = new Date();
    const dates = [];
    
    // Добавляем сегодняшнюю дату как доступную
    dates.push({
      date: new Date(today),
      day: today.getDate(),
      month: today.getMonth(),
      year: today.getFullYear(),
      available: true,
      isWeekend: isWeekend(today),
      isToday: true
    });
    
    // Добавляем следующие 59 дней
    for (let i = 1; i <= 59; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      // Делаем все даты доступными, кроме некоторых выходных
      const isWeekendDay = isWeekend(date);
      const isAvailable = !(isWeekendDay && Math.random() < 0.5); // 50% выходных доступны
      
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

  const handleBook = () => {
    setShowCalendarModal(true);
    // Устанавливаем текущий месяц
    setCurrentMonth(new Date());
  };

  const handleSchedule = () => {
    onButtonClick('Расписание медосмотров', '');
  };

  const handlePrograms = () => {
    onButtonClick('Программы и стоимость медосмотров', '');
  };

  const handleBackToMain = () => {
    if (onBack) {
      onBack();
    }
  };

  const handleDateSelect = (date) => {
    // Проверяем доступность даты
    if (date && date.available) {
      setSelectedDate(date);
    } else if (date && !date.available) {
      // Если дата недоступна, не устанавливаем выбранную дату
      setSelectedDate(null);
      // Можно показать уведомление
      onButtonClick('Дата недоступна', 'Выберите другую дату');
    }
  };

  const handleConfirmBooking = () => {
    if (selectedDate && selectedDate.available) { // Дополнительная проверка
      const formattedDate = `${selectedDate.date.getDate().toString().padStart(2, '0')}.${(selectedDate.date.getMonth() + 1).toString().padStart(2, '0')}.${selectedDate.date.getFullYear()}`;
      const dayOfWeek = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][selectedDate.date.getDay()];
      
      onButtonClick('Запись на медосмотр', `Дата: ${formattedDate} (${dayOfWeek})`);
      setShowCalendarModal(false);
      setSelectedDate(null);
    } else {
      onButtonClick('Ошибка', 'Выберите доступную дату');
    }
  };

  const handleCloseModal = () => {
    setShowCalendarModal(false);
    setSelectedDate(null);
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
    
    // Исправляем отступы для первого дня месяца
    // Используем правильный день недели
    const firstDayOffset = getCorrectDayOfWeek(firstDay);
    for (let i = 0; i < firstDayOffset; i++) {
      days.push(null);
    }
    
    // Дни месяца
    const today = new Date();
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const date = new Date(year, month, i);
      const isToday = date.toDateString() === today.toDateString();
      
      // Ищем дату в доступных датах
      const isAvailableDate = availableDates.find(ad => 
        ad.date.getDate() === date.getDate() && 
        ad.date.getMonth() === date.getMonth() && 
        ad.date.getFullYear() === date.getFullYear()
      );
      
      const available = isAvailableDate ? isAvailableDate.available : true; // По умолчанию доступна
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

  return (
    <div className="health-check-page">
      {/* Шапка с кнопкой назад */}
      <header className="health-check-header">
        <h1 className="health-check-title">Медосмотры</h1>
      </header>

      {/* Основной контент */}
      <main className="health-check-content">
        {/* Блок с заголовком */}
        <section className="intro-section">
          <div className="intro-content">
            <h2>Check-up программы</h2>
            <p className="intro-text">
              Комплексные медицинские обследования для вашего здоровья
            </p>
          </div>
        </section>

        {/* 3 основные кнопки */}
        <section className="actions-section">
          <div className="actions-grid">
            {/* Кнопка 1: Записаться */}
            <button 
              className="action-btn book-btn"
              onClick={handleBook}
            >
              <div className="action-icon">
                📅
              </div>
              <div className="action-text">
                <span className="action-title">Записаться</span>
                <span className="action-subtitle">На приём или обследование</span>
              </div>
            </button>
            
            {/* Кнопка 2: Расписание */}
            <button 
              className="action-btn schedule-btn"
              onClick={handleSchedule}
            >
              <div className="action-icon">
                ⏰
              </div>
              <div className="action-text">
                <span className="action-title">Расписание</span>
                <span className="action-subtitle">Часы работы и записи</span>
              </div>
            </button>
            
            {/* Кнопка 3: Программы/Стоимость */}
            <button 
              className="action-btn programs-btn"
              onClick={handlePrograms}
            >
              <div className="action-icon">
                💰
              </div>
              <div className="action-text">
                <span className="action-title">Программы/Стоимость</span>
                <span className="action-subtitle">Цены и пакеты услуг</span>
              </div>
            </button>
          </div>
        </section>
        
        <button 
          className="back-to-main-btn"
          onClick={handleBackToMain}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          {t('mainPage.back', 'На главную')}
        </button>
      </main>

      {/* Модальное окно календаря */}
      {showCalendarModal && (
        <div className="calendar-modal-overlay" onClick={handleCloseModal}>
          <div className="calendar-modal" onClick={(e) => e.stopPropagation()}>
            {/* Шапка модального окна */}
            <div className="calendar-modal-header">
              <h3>Выберите дату записи</h3>
              <button className="modal-close-btn" onClick={handleCloseModal}>
                ✕
              </button>
            </div>

            {/* Выбранная дата */}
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
                  Выберите дату для записи на медосмотр
                </div>
              )}
            </div>

            {/* Календарь */}
            <div className="calendar-container">
              {/* Навигация по месяцам */}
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

              {/* Дни недели */}
              <div className="week-days">
                {getWeekDays().map((day, index) => (
                  <div key={index} className="week-day">
                    {day}
                  </div>
                ))}
              </div>

              {/* Дни месяца */}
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
      disabled={!day.available} // Отключаем кнопку для недоступных дат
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

            {/* Информация о выборе */}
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

            {/* Кнопка подтверждения */}
            <div className="calendar-actions">
              <button
                className="confirm-btn"
                onClick={handleConfirmBooking}
                disabled={!selectedDate}
              >
                {selectedDate ? `Записаться на ${formatDate(selectedDate.date)}` : 'Записаться на выбранную дату'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthCheckPage;