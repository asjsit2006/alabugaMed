import React from 'react';

const MainPage = ({ onButtonClick, onOpenPrice, onOpenFaq, onOpenReview, user }) => {
  return (
    <>
      {/* Шапка с приветствием */}
      <header className="header">
        <div className="clinic-logo">
          <div className="logo-icon">🏥</div>
          <h1>AlabugaMed</h1>
        </div>
        
        {user ? (
          <div className="user-greeting">
            <p>Добро пожаловать, {user.first_name}!</p>
          </div>
        ) : (
          <div className="user-greeting">
            <p>Добро пожаловать!</p>
          </div>
        )}
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>Здравствуйте, меня зовут AlabugaMed</h2>
          <p className="subtitle">Чем я могу вам помочь?</p>
        </div>

        {/* Сетка кнопок */}
        <div className="buttons-grid">
          <button className="service-btn" onClick={onOpenPrice}>
            <span className="btn-icon">💰</span>
            <span className="btn-text">Посмотреть прайс</span>
          </button>

          <button className="service-btn" onClick={() => onButtonClick('Медосмотры')}>
            <span className="btn-icon">🩺</span>
            <span className="btn-text">Медосмотры</span>
          </button>

          {/* <button className="service-btn" onClick={() => onButtonClick('Оставить отзыв')}>
            <span className="btn-icon">⭐</span>
            <span className="btn-text">Оставить отзыв</span>
          </button> */}

          <button className="service-btn" onClick={onOpenReview}>
  <span className="btn-icon">⭐</span>
  <span className="btn-text">Оставить отзыв</span>
</button>

          <button 
            className="service-btn" 
            onClick={onOpenFaq}
          >
            <span className="btn-icon">❓</span>
            <span className="btn-text">Ответ на частые вопросы</span>
          </button>

          <button className="service-btn" onClick={() => onButtonClick('Наши контакты')}>
            <span className="btn-icon">📞</span>
            <span className="btn-text">Наши контакты</span>
          </button>

          <button className="service-btn" onClick={() => onButtonClick('Поддержка')}>
            <span className="btn-icon">💬</span>
            <span className="btn-text">Поддержка</span>
          </button>
        </div>
      </main>

      {/* Футер */}
      <footer className="footer">
        <p>AlabugaMed - Ваше здоровье в надёжных руках</p>
        <p className="footer-info">Круглосуточная поддержка • Лицензированная клиника</p>
      </footer>
    </>
  );
};

export default MainPage;