import React from 'react';
import { useTranslation } from 'react-i18next';

const FaqPage = ({ onButtonClick, onBack }) => {
  const { t } = useTranslation();
  
  const faqData = [
    {
      question: t('faqPage.questions.howToBook'),
      answer: t('faqPage.answers.howToBook')
    },
    {
      question: t('faqPage.questions.requiredDocuments'),
      answer: t('faqPage.answers.requiredDocuments')
    },
    {
      question: t('faqPage.questions.insurance'),
      answer: t('faqPage.answers.insurance')
    },
    {
      question: t('faqPage.questions.urgentTests'),
      answer: t('faqPage.answers.urgentTests')
    },
    {
      question: t('faqPage.questions.getResults'),
      answer: t('faqPage.answers.getResults')
    },
    {
      question: t('faqPage.questions.medicalExam'),
      answer: t('faqPage.answers.medicalExam')
    },
    {
      question: t('faqPage.questions.homeDoctor'),
      answer: t('faqPage.answers.homeDoctor')
    },
    {
      question: t('faqPage.questions.parking'),
      answer: t('faqPage.answers.parking')
    },
    {
      question: t('faqPage.questions.paymentMethods'),
      answer: t('faqPage.answers.paymentMethods')
    },
    {
      question: t('faqPage.questions.taxDeduction'),
      answer: t('faqPage.answers.taxDeduction')
    }
  ];

  return (
    <div className="faq-page">
      {/* Заголовок */}
      <div className="faq-header">
        <div className="section-divider">
          <h2>{t('faqPage.title')}</h2>
          <p className="faq-subtitle">{t('faqPage.subtitle')}</p>
        </div>
      </div>

      {/* Список вопросов */}
      <div className="faq-list-container">
        <div className="faq-list">
          {faqData.map((item, index) => (
            <div key={index} className="faq-item">
              <div className="faq-question">
                <span className="question-number">{index + 1}.</span>
                <span className="question-text">{item.question}</span>
              </div>
              <div className="faq-answer">
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Кнопка назад внизу */}
      <div className="faq-footer">
        <button className="service-btn back-btn" onClick={onBack}>
          <span className="btn-icon">←</span>
          <span className="btn-text">{t('faqPage.backButton')}</span>
        </button>
      </div>
    </div>
  );
};

export default FaqPage;