// import React, { useState, useEffect, useCallback } from 'react';
// import { useTranslation } from 'react-i18next';
// import SupportPage from '../SupportPage/SupportPage';
// import ContactsPage from '../ContactsPage/ContactsPage';

// const MainPage = ({ 
//   onButtonClick, 
//   onOpenPrice, 
//   onOpenFaq, 
//   onOpenReview, 
//   user,
//   onOpenRadiology,
//   onOpenLab,
//   onOpenCheckup,
//   onOpenFunctional,
//   onOpenCosmetology,
//   onOpenDoctors,
//   onOpenCT,
//   onOpenXRay,
//   onOpenMRI,
//   onOpenMaleHealth,
//   onOpenFemaleHealth,
//   onOpenCardioPrevention,
//   onOpenInfectionControl,
//   onOpenRemoval,
//   onOpenPhototherapy,
//   onOpenVesselRemoval,
//   onOpenSkinResurfacing,
//   onOpenDoctorServices,
//   onOpenHealthCheck
// }) => {
//   const { t, i18n } = useTranslation();
//   const [showLanguageModal, setShowLanguageModal] = useState(false);
//   const [searchQuery, setSearchQuery] = useState('');
//   const [searchResults, setSearchResults] = useState([]);
//   const [showResults, setShowResults] = useState(false);
//   const [selectedResultIndex, setSelectedResultIndex] = useState(-1);
//   const [showSupport, setShowSupport] = useState(false);

//   const [showContacts, setShowContacts] = useState(false);


//   const languages = [
//     { code: 'ru', name: 'Русский', flag: '🇷🇺' },
//     { code: 'en', name: 'English', flag: '🇺🇸' },
//     { code: 'tt', name: 'Татарча', flag: '🇹🇭' },
//     { code: 'fr', name: 'Français', flag: '🇫🇷'},
//     { code: 'pt', name: 'Português', flag: '🇵🇹'},
//     { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
//   ];

//   // Функция для транслитерации
//   const transliterate = (str) => {
//     const ruToEn = {
//       'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd',
//       'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i',
//       'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
//       'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't',
//       'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch',
//       'ш': 'sh', 'щ': 'shch', 'ъ': '', 'ы': 'y', 'ь': '',
//       'э': 'e', 'ю': 'yu', 'я': 'ya',
//       'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D',
//       'Е': 'E', 'Ё': 'Yo', 'Ж': 'Zh', 'З': 'Z', 'И': 'I',
//       'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N',
//       'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T',
//       'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch',
//       'Ш': 'Sh', 'Щ': 'Shch', 'Ъ': '', 'Ы': 'Y', 'Ь': '',
//       'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya'
//     };
    
//     return str.toLowerCase().split('').map(char => ruToEn[char] || char).join('');
//   };

//   // Данные для поиска с привязкой к существующим страницам
//   const searchableItems = [
//     // Основные разделы
//     { 
//       id: 1, 
//       title: 'Прайс-лист', 
//       keywords: ['прайс', 'цены', 'стоимость', 'price', 'pricing', 'прайслист'], 
//       category: 'section',
//       action: onOpenPrice
//     },
//     { 
//       id: 2, 
//       title: 'Медосмотры', 
//       keywords: ['медосмотр', 'медицинский осмотр', 'checkup', 'медкомиссия', 'профосмотр', 'осмотр', 'чекап', 'чек-ап'], 
//       category: 'service',
//       action: () => onOpenHealthCheck && onOpenHealthCheck()
//     },
//     { 
//       id: 3, 
//       title: 'Врачи', 
//       keywords: ['врачи', 'доктора', 'специалисты', 'doctor', 'doctors', 'специалист'], 
//       category: 'section',
//       action: () => onOpenDoctors && onOpenDoctors()
//     },
//     { 
//       id: 4, 
//       title: 'Частые вопросы', 
//       keywords: ['вопросы', 'faq', 'часто задаваемые вопросы', 'помощь', 'справка', 'инструкция'], 
//       category: 'section',
//       action: onOpenFaq
//     },
//     { 
//       id: 5, 
//       title: 'Отзывы', 
//       keywords: ['отзывы', 'рейтинг', 'оставить отзыв', 'review', 'feedback', 'мнение'], 
//       category: 'section',
//       action: onOpenReview
//     },
//     { 
//       id: 6, 
//       title: 'Поддержка', 
//       keywords: ['поддержка', 'помощь', 'техподдержка', 'support', 'help', 'техническая помощь', 'вопрос', 'консультация'], 
//       category: 'section',
//       action: () => handleOpenSupport()
//     },
    
//     // Лабораторные исследования
//     { 
//       id: 7, 
//       title: 'Лаборатория', 
//       keywords: ['лаборатория', 'анализы', 'лабораторные исследования', 'lab', 'анализ', 'исследование'], 
//       category: 'service',
//       action: () => onOpenLab && onOpenLab()
//     },
//     { 
//       id: 8, 
//       title: 'Анализ крови', 
//       keywords: ['кровь', 'анализ крови', 'гематология', 'blood', 'гемоглобин', 'лейкоциты'], 
//       category: 'service',
//       action: () => {
//         onOpenLab && onOpenLab();
//       }
//     },
//     { 
//       id: 9, 
//       title: 'Биохимия', 
//       keywords: ['биохимия', 'биохимический анализ', 'biochemistry', 'холестерин', 'сахар'], 
//       category: 'service',
//       action: () => {
//         onOpenLab && onOpenLab();
//       }
//     },
    
//     // Рентген и КТ
//     { 
//       id: 10, 
//       title: 'Рентген', 
//       keywords: ['рентген', 'xray', 'рентгенография', 'флюорография', 'рентгеновский'], 
//       category: 'service',
//       action: () => onOpenXRay && onOpenXRay()
//     },
//     { 
//       id: 11, 
//       title: 'КТ', 
//       keywords: ['кт', 'компьютерная томография', 'ct', 'томография', 'сканер'], 
//       category: 'service',
//       action: () => onOpenCT && onOpenCT()
//     },
//     { 
//       id: 12, 
//       title: 'МРТ', 
//       keywords: ['мрт', 'магнитно-резонансная томография', 'mri', 'томография'], 
//       category: 'service',
//       action: () => onOpenMRI && onOpenMRI()
//     },
    
//     // Мужское здоровье
//     { 
//       id: 13, 
//       title: 'Мужское здоровье', 
//       keywords: ['мужское', 'мужчина', 'мужской', 'андрология', 'простата', 'тестостерон'], 
//       category: 'service',
//       action: () => onOpenMaleHealth && onOpenMaleHealth()
//     },
    
//     // Женское здоровье
//     { 
//       id: 14, 
//       title: 'Женское здоровье', 
//       keywords: ['женское', 'женщина', 'женский', 'гинекология', 'маммология', 'менструация'], 
//       category: 'service',
//       action: () => onOpenFemaleHealth && onOpenFemaleHealth()
//     },
    
//     // Кардиология
//     { 
//       id: 15, 
//       title: 'Кардиология', 
//       keywords: ['кардиология', 'сердце', 'кардиолог', 'давление', 'гипертония', 'экг'], 
//       category: 'service',
//       action: () => onOpenCardioPrevention && onOpenCardioPrevention()
//     },
    
//     // Косметология
//     { 
//       id: 16, 
//       title: 'Косметология', 
//       keywords: ['косметология', 'косметолог', 'уход', 'красота', 'косметика', 'лицо'], 
//       category: 'service',
//       action: () => onOpenCosmetology && onOpenCosmetology()
//     },
//     { 
//       id: 17, 
//       title: 'Удаление', 
//       keywords: ['удаление', 'удалить', 'лазер', 'удаление лазером', 'папиллома', 'бородавка'], 
//       category: 'service',
//       action: () => onOpenRemoval && onOpenRemoval()
//     },
//     { 
//       id: 18, 
//       title: 'Фототерапия', 
//       keywords: ['фототерапия', 'светолечение', 'фотолечение', 'кожа', 'акне', 'угри'], 
//       category: 'service',
//       action: () => onOpenPhototherapy && onOpenPhototherapy()
//     },
    
//     // Функциональная диагностика
//     { 
//       id: 19, 
//       title: 'Функциональная диагностика', 
//       keywords: ['функциональная', 'диагностика', 'экг', 'узи', 'эхокг', 'спирография'], 
//       category: 'service',
//       action: () => onOpenFunctional && onOpenFunctional()
//     },
    
//     // Контакты и поддержка
//     { 
//       id: 20, 
//       title: 'Контакты', 
//       keywords: ['контакты', 'адрес', 'телефон', 'location', 'contact', 'где находимся'], 
//       category: 'section',
//       action: () => onButtonClick('Наши контакты')
//     },
//   ];

//   // Функция для нормализации строки поиска
//   const normalizeSearchString = (str) => {
//     return str
//       .toLowerCase()
//       .replace(/[^\w\s]/gi, '')
//       .trim();
//   };

//   // Функция поиска
//   const performSearch = useCallback((query) => {
//     const normalizedQuery = normalizeSearchString(query);
//     const transliteratedQuery = transliterate(query);
    
//     if (!normalizedQuery) {
//       setSearchResults([]);
//       setShowResults(false);
//       return;
//     }

//     const results = searchableItems.filter(item => {
//       // Поиск по заголовку
//       const normalizedTitle = normalizeSearchString(item.title);
//       if (normalizedTitle.includes(normalizedQuery) || 
//           transliterate(normalizedTitle).includes(transliteratedQuery)) {
//         return true;
//       }

//       // Поиск по ключевым словам
//       for (const keyword of item.keywords) {
//         const normalizedKeyword = normalizeSearchString(keyword);
//         if (normalizedKeyword.includes(normalizedQuery) || 
//             transliterate(normalizedKeyword).includes(transliteratedQuery)) {
//           return true;
//         }
//       }

//       return false;
//     });

//     setSearchResults(results.slice(0, 5));
//     setShowResults(results.length > 0);
//     setSelectedResultIndex(-1);
//   }, []);

//   // Обработчик изменения поискового запроса
//   const handleSearchChange = (e) => {
//     const value = e.target.value;
//     setSearchQuery(value);
//     performSearch(value);
//   };

//   // Обработчик клика по результату поиска
//   const handleResultClick = (result) => {
//     if (result.action) {
//       result.action();
//     }
//     setSearchQuery('');
//     setShowResults(false);
//   };


//   const handleOpenContacts = () => {
//   setShowContacts(true);
// };


//   // Обработчик нажатия клавиш в поиске
//   const handleKeyDown = (e) => {
//     if (!showResults) return;

//     switch (e.key) {
//       case 'ArrowDown':
//         e.preventDefault();
//         setSelectedResultIndex(prev => 
//           prev < searchResults.length - 1 ? prev + 1 : prev
//         );
//         break;
//       case 'ArrowUp':
//         e.preventDefault();
//         setSelectedResultIndex(prev => prev > 0 ? prev - 1 : prev);
//         break;
//       case 'Enter':
//         e.preventDefault();
//         if (selectedResultIndex >= 0 && searchResults[selectedResultIndex]) {
//           handleResultClick(searchResults[selectedResultIndex]);
//         }
//         break;
//       case 'Escape':
//         setShowResults(false);
//         break;
//       default:
//         break;
//     }
//   };

//   // Закрытие результатов при клике вне области
//   useEffect(() => {
//     const handleClickOutside = () => {
//       setTimeout(() => {
//         setShowResults(false);
//       }, 200);
//     };

//     document.addEventListener('click', handleClickOutside);
//     return () => {
//       document.removeEventListener('click', handleClickOutside);
//     };
//   }, []);

//   const changeLanguage = (lng) => {
//     i18n.changeLanguage(lng);
//     localStorage.setItem('language', lng);
//     setShowLanguageModal(false);
//   };

//   const getCurrentLanguage = () => {
//     return languages.find(lang => lang.code === i18n.language) || languages[0];
//   };

//   // Функция для открытия поддержки
//   const handleOpenSupport = () => {
//     setShowSupport(true);
//   };

//   // Функция для возврата на главную
//   const handleBackToMain = () => {
//     setShowSupport(false);
//   };

//   // Если открыта страница поддержки, показываем её
//   if (showSupport) {
//     return (
//       <div className="support-page-wrapper">
//         <SupportPage onBack={handleBackToMain}/>
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Шапка с логотипом */}
//       <header className="header">
//         <div className="clinic-logo">
//           <svg 
//             className="clinic-logo-svg"
//             viewBox="700 350 500 300" 
//             xmlns="http://www.w3.org/2000/svg"
//             preserveAspectRatio="xMidYMid meet"
//           >
//             <defs>
//               <style>
//                 {`
//                   .logo-st0{fill:#FFFFFF;}
//                   .logo-st1{fill:#FFFFFF;}
//                 `}
//               </style>
//             </defs>
//             <path class="logo-st0" d="M810.8,408c-14-0.7-25.3-11.5-26.9-25.3c-1.1-10.6-9.6-18.7-20.1-19.7c0,0,0,0-0.1,0c0,0,0,0-0.1,0c-0.3,0-0.6,0-0.8,0c-0.1,0-0.3,0-0.4,0c-0.1,0-0.4,0-0.6,0c-0.1,0-0.4,0-0.6,0c-0.1,0-0.3,0-0.4,0c-0.3,0-0.6,0-0.8,0c0,0,0,0-0.1,0c0,0,0,0-0.1,0c-10.5,0.8-19,9.1-20.1,19.7c-1.6,13.9-12.9,24.6-26.9,25.3c-12.2,0.6-21.6,10.6-21.6,22.9c0,7.2,3.5,14.1,9.3,18.5c4,3,8.6,4.4,13.6,4.4c11.7,0,21.8-9.1,22.8-20.8c1-10.2,7.2-18.7,15.8-22.9c5.7-2.8,12.4-2.8,18.1,0c8.8,4.2,15,12.9,15.8,22.9c1.1,11.6,11,20.8,22.8,20.8c5,0,9.5-1.6,13.6-4.4c5.8-4.2,9.3-11.2,9.3-18.5C832.4,418.7,823,408.7,810.8,408z"/>
//             <path class="logo-st0" d="M761.7,496.6c12,0,21.8-9.7,21.8-21.8c0-12-9.7-21.8-21.8-21.8c-12,0-21.8,9.7-21.8,21.8C739.9,486.9,749.7,496.6,761.7,496.6z"/>
//             <path class="logo-st1" d="M852.1,528.6c0,1.8,1,2.8,3.1,2.8c0.6,0,1.1-0.1,1.7-0.3v9.8c-2.4,1-4.9,1.4-7.9,1.4c-5,0-8.5-1.7-10.6-5c-4.5,3.5-9.8,5.4-15.4,5.4c-4.4,0-8.1-1.3-11-3.7c-3-2.4-4.4-5.8-4.4-10c0-2.7,0.6-5,1.7-6.9c1.1-2,2.7-3.5,4.7-4.5c2-1,4-1.8,6.1-2.3c2.1-0.4,4.4-0.7,6.6-0.7c3.4,0,6.5,0.3,9.6,1v-1.7c0-1.7-0.8-3-2.4-4c-1.6-1-3.8-1.6-6.9-1.6c-4.7,0-9.9,1.1-15.6,3.4v-13.2c6.1-2,11.7-3,17.3-3c7.6,0,13.3,1.6,17.3,4.7c4,3.1,5.9,8.5,5.9,16v12.3H852.1z M823.7,527.7c0,1.3,0.4,2.3,1.4,3.1c1,0.8,2.3,1.3,3.8,1.3c2.8,0,5.2-0.7,7.4-2.3v-5.9c-1.7-0.6-3.5-0.8-5.7-0.8C825.9,522.9,823.7,524.5,823.7,527.7z"/>
//             <path class="logo-st1" d="M884.9,508.9c-0.3,5-0.8,9.3-1.4,13.2c-0.7,3.7-1.6,7.2-2.8,10.5s-3,5.7-5.2,7.4c-2.1,1.7-4.8,2.5-7.8,2.5c-2.4,0-5.1-0.4-7.9-1.4v-12.4c1,0.4,1.7,0.6,2.5,0.6c1.1,0,2.1-0.4,2.8-1.1c0.8-0.7,1.6-1.8,2.1-3.4c0.6-1.6,1.1-3.1,1.4-4.8c0.4-1.7,0.7-3.8,1-6.6c0.3-2.8,0.4-5.2,0.6-7.5c0.1-2.1,0.3-5.1,0.4-8.6h37.9v44.4h-15.7V509h-7.9V508.9z"/>
//             <path class="logo-st1" d="M959.9,528.6c0,1.8,1,2.8,3.1,2.8c0.6,0,1.1-0.1,1.7-0.3v9.8c-2.4,1-5,1.4-7.9,1.4c-4.9,0-8.5-1.7-10.6-5c-4.5,3.5-9.8,5.4-15.4,5.4c-4.4,0-8.1-1.3-11-3.7c-3-2.4-4.4-5.8-4.4-10c0-2.7,0.6-5,1.7-6.9c1.1-2,2.7-3.5,4.7-4.5c2-1,4-1.8,6.1-2.3c2.1-0.4,4.4-0.7,6.6-0.7c3.4,0,6.5,0.3,9.6,1v-1.7c0-1.7-0.8-3-2.4-4c-1.6-1-3.8-1.6-6.9-1.6c-4.7,0-9.9,1.1-15.6,3.4v-13.2c6.1-2,11.7-3,17.3-3c7.6,0,13.3,1.6,17.3,4.7c4,3.1,5.9,8.5,5.9,16v12.3H959.9z M931.4,527.7c0,1.3,0.4,2.3,1.4,3.1c1,0.8,2.3,1.3,3.8,1.3c2.8,0,5.2-0.7,7.4-2.3v-5.9c-1.7-0.6-3.5-0.8-5.7-0.8C933.8,522.9,931.4,524.5,931.4,527.7z"/>
//             <path class="logo-st1" d="M1017.7,521.3c0,6.8-2.3,12.2-6.8,15.7c-4.5,3.7-10.3,5.5-17.3,5.5c-7.1,0-12.9-2.1-17.4-6.5c-4.5-4.4-6.6-11.3-6.6-20.8c0-14.3,4.5-24.3,13.6-30c3.5-2.3,7.5-3.8,11.9-4.7c4.4-1,8.2-1.7,11.3-2.3c3.3-0.6,5.7-1.7,7.4-3.3V489c-2.1,2-5.7,3.1-10.5,3.7c-4.9,0.6-8.5,1.4-10.7,2.5c-2.1,1-3.8,2.7-5,4.8c-1.3,2.1-1.8,4.2-1.8,6.2c3.4-4.1,7.8-6.2,13.4-6.2c5.5,0,9.9,1.8,13.3,5.7C1016,509.5,1017.7,514.7,1017.7,521.3z M986,518.5c-0.1,0.8-0.3,1.8-0.3,2.8s0.1,2,0.3,2.8c0.1,0.8,0.6,1.8,1,3c0.4,1,1.3,1.8,2.4,2.5c1.1,0.7,2.5,1,4.1,1c1.6,0,3-0.3,4.1-1c1.1-0.7,2-1.6,2.4-2.5c0.4-1,0.8-2,1-3c0.1-0.8,0.3-1.8,0.3-2.8s-0.1-2-0.3-2.8c-0.1-0.8-0.6-1.8-1-3c-0.4-1-1.3-1.8-2.4-2.5c-1.1-0.7-2.5-1-4.1-1c-1.6,0-3,0.3-4.1,1c-1.1,0.7-2,1.6-2.4,2.5C986.6,516.7,986.2,517.7,986,518.5z"/>
//             <path class="logo-st1" d="M1045,523.3l9.1-26.4h16.1l-18.5,49.1c-4.4,11.3-11,17-20.4,17c-2.3,0-5-0.4-8.2-1.3v-13c2.1,0.4,4.1,0.7,5.9,0.7c4.1,0,7.2-2.4,9.2-7.1l-20.6-45.4h16.7L1045,523.3z"/>
//             <path class="logo-st1" d="M1091.4,541.3h-15.7v-44.4h34.7v13h-18.8v31.4H1091.4z"/>
//             <path class="logo-st1" d="M1157.3,528.6c0,1.8,1,2.8,3.1,2.8c0.6,0,1.1-0.1,1.7-0.3v9.8c-2.4,1-4.9,1.4-7.9,1.4c-5,0-8.5-1.7-10.6-5c-4.5,3.5-9.8,5.4-15.4,5.4c-4.4,0-8.1-1.3-11-3.7c-3-2.4-4.4-5.8-4.4-10c0-2.7,0.6-5,1.7-6.9c1.1-2,2.7-3.5,4.7-4.5c2-1,4-1.8,6.1-2.3c2.1-0.4,4.4-0.7,6.7-0.7c3.4,0,6.5,0.3,9.6,1v-1.7c0-1.7-0.8-3-2.4-4c-1.6-1-3.8-1.6-6.9-1.6c-4.7,0-9.9,1.1-15.6,3.4v-13.2c6.1-2,11.7-3,17.3-3c7.6,0,13.3,1.6,17.2,4.7c4,3.1,5.9,8.5,5.9,16v12.3H1157.3z M1128.9,527.7c0,1.3,0.4,2.3,1.4,3.1c1,0.8,2.3,1.3,3.8,1.3c2.8,0,5.2-0.7,7.4-2.3v-5.9c-1.7-0.6-3.5-0.8-5.7-0.8C1131.3,522.9,1128.9,524.5,1128.9,527.7z"/>
//             <path class="logo-st0" d="M813.3,587.2h-6.5v-23.1h6.4l7.2,11.5l7.2-11.5h6.4v23.1h-6.4v-13.6l-5.4,8.7h-3.3l-5.4-8.7v13.6H813.3z"/>
//             <path class="logo-st0" d="M838.5,575.6c0-2.1,0.3-3.9,1.1-5.6c0.8-1.6,1.6-2.9,2.9-3.8c1.1-1,2.5-1.6,3.8-2.1c1.3-0.5,2.6-0.7,4.1-0.7c2.3,0,4.3,0.5,6.1,1.3c1.8,0.8,2.9,2,3.8,3.3c0.8,1.3,1.3,2.9,1.6,4.6c0.3,1.6,0.2,3.4-0.3,5.1h-16.4c0.3,1.6,1.3,2.8,2.8,3.6c1.5,0.8,3.3,1.1,5.4,1.1c2.6,0,4.9-0.5,7-1.5v5.2c-2.3,1-5.1,1.5-8.5,1.5c-3.9,0-7-1.1-9.7-3.3C839.7,582.4,838.5,579.5,838.5,575.6z M855.5,573.4c0.2-1-0.2-2.1-1-3.3c-0.8-1.1-2.1-1.6-3.9-1.6c-1.5,0-2.8,0.5-3.8,1.3c-1,0.8-1.6,2.1-1.6,3.6H855.5z"/>
//             <path class="logo-st0" d="M870.1,593.4h-6.2v-11.3h3.3c2.5-4.3,3.6-10.1,3.4-18h19v18h3.4v11.3h-6.2v-6.1h-16.7V593.4z M876.6,569.2c-0.2,5.2-1,9.7-2.6,12.9h8.8v-12.9H876.6z"/>
//           </svg>
//         </div>
        
//         {user ? (
//           <div className="user-greeting">
//             <p>{t('mainPage.welcome')}, {user.first_name}!</p>
//           </div>
//         ) : (
//           <div className="user-greeting">
//             <p>{t('mainPage.welcome')}</p>
//           </div>
//         )}
//       </header>

//       {/* Основной контент */}
//       <main className="main-content">
//         <div className="welcome-section">
//           <h2>{t('mainPage.title')}</h2>
//           <p className="subtitle">{t('mainPage.subtitle')}</p>
//         </div>

//         {/* Поисковая строка */}
//         <div className="search-container">
//           <div className="search-input-wrapper">
//             <div className="search-icon">
//               <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//                 <circle cx="11" cy="11" r="8"></circle>
//                 <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
//               </svg>
//             </div>
//             <input
//               type="text"
//               className="search-input"
//               placeholder="Поиск услуг, врачей, анализов..."
//               value={searchQuery}
//               onChange={handleSearchChange}
//               onKeyDown={handleKeyDown}
//               onClick={(e) => e.stopPropagation()}
//             />
//             {searchQuery && (
//               <button 
//                 className="search-clear-btn"
//                 onClick={() => {
//                   setSearchQuery('');
//                   setShowResults(false);
//                 }}
//               >
//                 ✕
//               </button>
//             )}
//           </div>
          
//           {/* Результаты поиска */}
//           {showResults && searchResults.length > 0 && (
//             <div className="search-results">
//               <div className="search-results-header">
//                 <span className="results-count">
//                   Найдено {searchResults.length} {searchResults.length === 1 ? 'результат' : 
//                     searchResults.length > 1 && searchResults.length < 5 ? 'результата' : 'результатов'}
//                 </span>
//               </div>
//               <div className="search-results-list">
//                 {searchResults.map((result, index) => (
//                   <div
//                     key={result.id}
//                     className={`search-result-item ${selectedResultIndex === index ? 'selected' : ''}`}
//                     onClick={() => handleResultClick(result)}
//                     onMouseEnter={() => setSelectedResultIndex(index)}
//                   >
//                     <div className="result-content">
//                       <div className="result-title">{result.title}</div>
//                       <div className="result-category">
//                         {result.category === 'section' ? 'Раздел' : 
//                          result.category === 'service' ? 'Услуга' : 'Врач'}
//                       </div>
//                     </div>
//                     <div className="result-arrow">→</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {showResults && searchResults.length === 0 && searchQuery && (
//             <div className="search-results">
//               <div className="no-results">
//                 <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
//                   <circle cx="12" cy="12" r="10"></circle>
//                   <line x1="12" y1="8" x2="12" y2="12"></line>
//                   <line x1="12" y1="16" x2="12.01" y2="16"></line>
//                 </svg>
//                 <p>Ничего не найдено</p>
//                 <p className="no-results-hint">
//                   Попробуйте другие ключевые слова: "анализы", "рентген", "врач"
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Сетка кнопок */}
//         <div className="buttons-grid">
//           <button className="service-btn" onClick={onOpenPrice}>
//             <span className="btn-icon">
//               <img 
//                 src={`${process.env.PUBLIC_URL}/icons/price.png`}
//                 alt={t('mainPage.price')}
//               />
//             </span>
//             <span className="btn-text">{t('mainPage.price')}</span>
//           </button>

//           <button 
//             className="service-btn" 
//             onClick={() => onOpenHealthCheck && onOpenHealthCheck()}
//           >
//             <span className="btn-icon">
//               <img 
//                 src={`${process.env.PUBLIC_URL}/icons/checkup.png`}
//                 alt={t('mainPage.checkup')}
//               />
//             </span>
//             <span className="btn-text">{t('mainPage.checkup')}</span>
//           </button>

//           {/* НОВАЯ КНОПКА: Прием специалиста */}
//     <button 
//   className="service-btn" 
//   onClick={handleOpenContacts}  // ПРАВИЛЬНО: передача функции
// >
//             <span className="btn-icon">
//               👨‍⚕️
//             </span>
//             <span className="btn-text">Прием специалиста</span>
//           </button>

//           <button className="service-btn" onClick={onOpenReview}>
//             <span className="btn-icon">
//               <img 
//                 src={`${process.env.PUBLIC_URL}/icons/review.png`}
//                 alt={t('mainPage.review')}
//               />
//             </span>
//             <span className="btn-text">{t('mainPage.review')}</span>
//           </button>

//           <button className="service-btn" onClick={onOpenFaq}>
//             <span className="btn-icon">
//               <img 
//                 src={`${process.env.PUBLIC_URL}/icons/faq.png`}
//                 alt={t('mainPage.faq')}
//               />
//             </span>
//             <span className="btn-text">{t('mainPage.faq')}</span>
//           </button>

//           <button className="service-btn" onClick={() => onButtonClick('Наши контакты')}>
//             <span className="btn-icon">
//               <img 
//                 src={`${process.env.PUBLIC_URL}/icons/contacts.png`}
//                 alt={t('mainPage.contacts')}
//               />
//             </span>
//             <span className="btn-text">{t('mainPage.contacts')}</span>
//           </button>

//           <button className="service-btn" onClick={handleOpenSupport}>
//             <span className="btn-icon">
//               <img 
//                 src={`${process.env.PUBLIC_URL}/icons/support.png`}
//                 alt={t('mainPage.support')}
//               />
//             </span>
//             <span className="btn-text">{t('mainPage.support')}</span>
//           </button>

//           {/* Кнопка смены языка */}
//           <button 
//             className="service-btn language-btn"
//             onClick={() => setShowLanguageModal(true)}
//           >
//             <span className="btn-icon">
//               {getCurrentLanguage().flag}
//             </span>
//             <span className="btn-text">
//               {t('mainPage.lang')}
//             </span>
//           </button>
//         </div>
//       </main>

//       {/* Футер */}
//       <footer className="footer">
//         <p>AlabugaMed - Ваше здоровье в надёжных руках</p>
//         <p className="footer-info">Круглосуточная поддержка • Лицензированная клиника</p>
//       </footer>

//       {/* Модальное окно выбора языка */}
//       {showLanguageModal && (
//         <div className="language-modal-overlay" onClick={() => setShowLanguageModal(false)}>
//           <div className="language-modal" onClick={(e) => e.stopPropagation()}>
//             <div className="language-modal-header">
//               <h3>Выберите язык</h3>
//               <button 
//                 className="modal-close-btn"
//                 onClick={() => setShowLanguageModal(false)}
//               >
//                 ✕
//               </button>
//             </div>
            
//             <div className="language-modal-body">
//               {languages.map((language) => (
//                 <button
//                   key={language.code}
//                   className={`language-modal-option ${i18n.language === language.code ? 'active' : ''}`}
//                   onClick={() => changeLanguage(language.code)}
//                 >
//                   <div className="language-option-content">
//                     <span className="language-flag-big">{language.flag}</span>
//                     <div className="language-info">
//                       <span className="language-name-modal">{language.name}</span>
//                       {i18n.language === language.code && (
//                         <span className="language-current-badge">Текущий</span>
//                       )}
//                     </div>
//                   </div>
//                   {i18n.language === language.code && (
//                     <span className="language-selected-icon">✓</span>
//                   )}
//                 </button>
//               ))}
//             </div>
            
//             <div className="language-modal-footer">
//               <button 
//                 className="modal-cancel-btn"
//                 onClick={() => setShowLanguageModal(false)}
//               >
//                 Отмена
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//       {showContacts && (
//   <ContactsPage onBack={() => setShowContacts(false)} />
// )}
//     </>
//   );
// };

// export default MainPage;





import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import SupportPage from '../SupportPage/SupportPage';
import ContactsPage from '../ContactsPage/ContactsPage';

const MainPage = ({ 
  onButtonClick, 
  onOpenPrice, 
  onOpenFaq, 
  onOpenReview, 
  user,
  onOpenRadiology,
  onOpenLab,
  onOpenCheckup,
  onOpenFunctional,
  onOpenCosmetology,
  onOpenDoctors,
  onOpenCT,
  onOpenXRay,
  onOpenMRI,
  onOpenMaleHealth,
  onOpenFemaleHealth,
  onOpenCardioPrevention,
  onOpenInfectionControl,
  onOpenRemoval,
  onOpenPhototherapy,
  onOpenVesselRemoval,
  onOpenSkinResurfacing,
  onOpenDoctorServices,
  onOpenHealthCheck
}) => {
  const { t, i18n } = useTranslation();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [selectedResultIndex, setSelectedResultIndex] = useState(-1);
  const [showSupport, setShowSupport] = useState(false);
  const [showContacts, setShowContacts] = useState(false);

  const languages = [
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'tt', name: 'Татарча', flag: '🇹🇭' },
    { code: 'fr', name: 'Français', flag: '🇫🇷'},
    { code: 'pt', name: 'Português', flag: '🇵🇹'},
    { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' }
  ];

  // Функция для транслитерации
  const transliterate = (str) => {
    const ruToEn = {
      'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd',
      'е': 'e', 'ё': 'yo', 'ж': 'zh', 'з': 'z', 'и': 'i',
      'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
      'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't',
      'у': 'u', 'ф': 'f', 'х': 'kh', 'ц': 'ts', 'ч': 'ch',
      'ш': 'sh', 'щ': 'shch', 'ъ': '', 'ы': 'y', 'ь': '',
      'э': 'e', 'ю': 'yu', 'я': 'ya',
      'А': 'A', 'Б': 'B', 'В': 'V', 'Г': 'G', 'Д': 'D',
      'Е': 'E', 'Ё': 'Yo', 'Ж': 'Zh', 'З': 'Z', 'И': 'I',
      'Й': 'Y', 'К': 'K', 'Л': 'L', 'М': 'M', 'Н': 'N',
      'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S', 'Т': 'T',
      'У': 'U', 'Ф': 'F', 'Х': 'Kh', 'Ц': 'Ts', 'Ч': 'Ch',
      'Ш': 'Sh', 'Щ': 'Shch', 'Ъ': '', 'Ы': 'Y', 'Ь': '',
      'Э': 'E', 'Ю': 'Yu', 'Я': 'Ya'
    };
    
    return str.toLowerCase().split('').map(char => ruToEn[char] || char).join('');
  };

  // Данные для поиска с привязкой к существующим страницам
  const searchableItems = [
    // Основные разделы
    { 
      id: 1, 
      title: 'Прайс-лист', 
      keywords: ['прайс', 'цены', 'стоимость', 'price', 'pricing', 'прайслист'], 
      category: 'section',
      action: onOpenPrice
    },
    { 
      id: 2, 
      title: 'Медосмотры', 
      keywords: ['медосмотр', 'медицинский осмотр', 'checkup', 'медкомиссия', 'профосмотр', 'осмотр', 'чекап', 'чек-ап'], 
      category: 'service',
      action: () => onOpenHealthCheck && onOpenHealthCheck()
    },
    { 
      id: 3, 
      title: 'Врачи', 
      keywords: ['врачи', 'доктора', 'специалисты', 'doctor', 'doctors', 'специалист'], 
      category: 'section',
      action: () => onOpenDoctors && onOpenDoctors()
    },
    { 
      id: 4, 
      title: 'Частые вопросы', 
      keywords: ['вопросы', 'faq', 'часто задаваемые вопросы', 'помощь', 'справка', 'инструкция'], 
      category: 'section',
      action: onOpenFaq
    },
    { 
      id: 5, 
      title: 'Отзывы', 
      keywords: ['отзывы', 'рейтинг', 'оставить отзыв', 'review', 'feedback', 'мнение'], 
      category: 'section',
      action: onOpenReview
    },
    { 
      id: 6, 
      title: 'Поддержка', 
      keywords: ['поддержка', 'помощь', 'техподдержка', 'support', 'help', 'техническая помощь', 'вопрос', 'консультация'], 
      category: 'section',
      action: () => handleOpenSupport()
    },
    
    // Лабораторные исследования
    { 
      id: 7, 
      title: 'Лаборатория', 
      keywords: ['лаборатория', 'анализы', 'лабораторные исследования', 'lab', 'анализ', 'исследование'], 
      category: 'service',
      action: () => onOpenLab && onOpenLab()
    },
    { 
      id: 8, 
      title: 'Анализ крови', 
      keywords: ['кровь', 'анализ крови', 'гематология', 'blood', 'гемоглобин', 'лейкоциты'], 
      category: 'service',
      action: () => {
        onOpenLab && onOpenLab();
      }
    },
    { 
      id: 9, 
      title: 'Биохимия', 
      keywords: ['биохимия', 'биохимический анализ', 'biochemistry', 'холестерин', 'сахар'], 
      category: 'service',
      action: () => {
        onOpenLab && onOpenLab();
      }
    },
    
    // Рентген и КТ
    { 
      id: 10, 
      title: 'Рентген', 
      keywords: ['рентген', 'xray', 'рентгенография', 'флюорография', 'рентгеновский'], 
      category: 'service',
      action: () => onOpenXRay && onOpenXRay()
    },
    { 
      id: 11, 
      title: 'КТ', 
      keywords: ['кт', 'компьютерная томография', 'ct', 'томография', 'сканер'], 
      category: 'service',
      action: () => onOpenCT && onOpenCT()
    },
    { 
      id: 12, 
      title: 'МРТ', 
      keywords: ['мрт', 'магнитно-резонансная томография', 'mri', 'томография'], 
      category: 'service',
      action: () => onOpenMRI && onOpenMRI()
    },
    
    // Мужское здоровье
    { 
      id: 13, 
      title: 'Мужское здоровье', 
      keywords: ['мужское', 'мужчина', 'мужской', 'андрология', 'простата', 'тестостерон'], 
      category: 'service',
      action: () => onOpenMaleHealth && onOpenMaleHealth()
    },
    
    // Женское здоровье
    { 
      id: 14, 
      title: 'Женское здоровье', 
      keywords: ['женское', 'женщина', 'женский', 'гинекология', 'маммология', 'менструация'], 
      category: 'service',
      action: () => onOpenFemaleHealth && onOpenFemaleHealth()
    },
    
    // Кардиология
    { 
      id: 15, 
      title: 'Кардиология', 
      keywords: ['кардиология', 'сердце', 'кардиолог', 'давление', 'гипертония', 'экг'], 
      category: 'service',
      action: () => onOpenCardioPrevention && onOpenCardioPrevention()
    },
    
    // Косметология
    { 
      id: 16, 
      title: 'Косметология', 
      keywords: ['косметология', 'косметолог', 'уход', 'красота', 'косметика', 'лицо'], 
      category: 'service',
      action: () => onOpenCosmetology && onOpenCosmetology()
    },
    { 
      id: 17, 
      title: 'Удаление', 
      keywords: ['удаление', 'удалить', 'лазер', 'удаление лазером', 'папиллома', 'бородавка'], 
      category: 'service',
      action: () => onOpenRemoval && onOpenRemoval()
    },
    { 
      id: 18, 
      title: 'Фототерапия', 
      keywords: ['фототерапия', 'светолечение', 'фотолечение', 'кожа', 'акне', 'угри'], 
      category: 'service',
      action: () => onOpenPhototherapy && onOpenPhototherapy()
    },
    
    // Функциональная диагностика
    { 
      id: 19, 
      title: 'Функциональная диагностика', 
      keywords: ['функциональная', 'диагностика', 'экг', 'узи', 'эхокг', 'спирография'], 
      category: 'service',
      action: () => onOpenFunctional && onOpenFunctional()
    },
    
    // Контакты
    { 
      id: 20, 
      title: 'Контакты', 
      keywords: ['контакты', 'адрес', 'телефон', 'location', 'contact', 'где находимся'], 
      category: 'section',
      action: () => handleOpenContacts()
    },
  ];

  // Функция для нормализации строки поиска
  const normalizeSearchString = (str) => {
    return str
      .toLowerCase()
      .replace(/[^\w\s]/gi, '')
      .trim();
  };

  // Функция поиска
  const performSearch = useCallback((query) => {
    const normalizedQuery = normalizeSearchString(query);
    const transliteratedQuery = transliterate(query);
    
    if (!normalizedQuery) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    const results = searchableItems.filter(item => {
      // Поиск по заголовку
      const normalizedTitle = normalizeSearchString(item.title);
      if (normalizedTitle.includes(normalizedQuery) || 
          transliterate(normalizedTitle).includes(transliteratedQuery)) {
        return true;
      }

      // Поиск по ключевым словам
      for (const keyword of item.keywords) {
        const normalizedKeyword = normalizeSearchString(keyword);
        if (normalizedKeyword.includes(normalizedQuery) || 
            transliterate(normalizedKeyword).includes(transliteratedQuery)) {
          return true;
        }
      }

      return false;
    });

    setSearchResults(results.slice(0, 5));
    setShowResults(results.length > 0);
    setSelectedResultIndex(-1);
  }, []);

  // Обработчик изменения поискового запроса
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    performSearch(value);
  };

  // Обработчик клика по результату поиска
  const handleResultClick = (result) => {
    if (result.action) {
      result.action();
    }
    setSearchQuery('');
    setShowResults(false);
  };

  // Обработчик нажатия клавиш в поиске
  const handleKeyDown = (e) => {
    if (!showResults) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedResultIndex(prev => 
          prev < searchResults.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedResultIndex(prev => prev > 0 ? prev - 1 : prev);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedResultIndex >= 0 && searchResults[selectedResultIndex]) {
          handleResultClick(searchResults[selectedResultIndex]);
        }
        break;
      case 'Escape':
        setShowResults(false);
        break;
      default:
        break;
    }
  };

  // Закрытие результатов при клике вне области
  useEffect(() => {
    const handleClickOutside = () => {
      setTimeout(() => {
        setShowResults(false);
      }, 200);
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('language', lng);
    setShowLanguageModal(false);
  };

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === i18n.language) || languages[0];
  };

  // Функция для открытия поддержки
  const handleOpenSupport = () => {
    setShowSupport(true);
  };

  // Функция для открытия контактов
  const handleOpenContacts = () => {
    setShowContacts(true);
  };

  // Функция для возврата на главную из поддержки
  const handleBackToMain = () => {
    setShowSupport(false);
  };

  // Если открыта страница поддержки, показываем её
  if (showSupport) {
    return (
      <div className="support-page-wrapper">
        <SupportPage onBack={handleBackToMain}/>
      </div>
    );
  }

  // Если открыта страница контактов, показываем её
  if (showContacts) {
    return (
      <ContactsPage onBack={() => setShowContacts(false)} />
    );
  }

  return (
    <>
      {/* Шапка с логотипом */}
      <header className="header">
        <div className="clinic-logo">
          <svg 
            className="clinic-logo-svg"
            viewBox="700 350 500 300" 
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <style>
                {`
                  .logo-st0{fill:#FFFFFF;}
                  .logo-st1{fill:#FFFFFF;}
                `}
              </style>
            </defs>
            <path className="logo-st0" d="M810.8,408c-14-0.7-25.3-11.5-26.9-25.3c-1.1-10.6-9.6-18.7-20.1-19.7c0,0,0,0-0.1,0c0,0,0,0-0.1,0c-0.3,0-0.6,0-0.8,0c-0.1,0-0.3,0-0.4,0c-0.1,0-0.4,0-0.6,0c-0.1,0-0.4,0-0.6,0c-0.1,0-0.3,0-0.4,0c-0.3,0-0.6,0-0.8,0c0,0,0,0-0.1,0c0,0,0,0-0.1,0c-10.5,0.8-19,9.1-20.1,19.7c-1.6,13.9-12.9,24.6-26.9,25.3c-12.2,0.6-21.6,10.6-21.6,22.9c0,7.2,3.5,14.1,9.3,18.5c4,3,8.6,4.4,13.6,4.4c11.7,0,21.8-9.1,22.8-20.8c1-10.2,7.2-18.7,15.8-22.9c5.7-2.8,12.4-2.8,18.1,0c8.8,4.2,15,12.9,15.8,22.9c1.1,11.6,11,20.8,22.8,20.8c5,0,9.5-1.6,13.6-4.4c5.8-4.2,9.3-11.2,9.3-18.5C832.4,418.7,823,408.7,810.8,408z"/>
            <path className="logo-st0" d="M761.7,496.6c12,0,21.8-9.7,21.8-21.8c0-12-9.7-21.8-21.8-21.8c-12,0-21.8,9.7-21.8,21.8C739.9,486.9,749.7,496.6,761.7,496.6z"/>
            <path className="logo-st1" d="M852.1,528.6c0,1.8,1,2.8,3.1,2.8c0.6,0,1.1-0.1,1.7-0.3v9.8c-2.4,1-4.9,1.4-7.9,1.4c-5,0-8.5-1.7-10.6-5c-4.5,3.5-9.8,5.4-15.4,5.4c-4.4,0-8.1-1.3-11-3.7c-3-2.4-4.4-5.8-4.4-10c0-2.7,0.6-5,1.7-6.9c1.1-2,2.7-3.5,4.7-4.5c2-1,4-1.8,6.1-2.3c2.1-0.4,4.4-0.7,6.6-0.7c3.4,0,6.5,0.3,9.6,1v-1.7c0-1.7-0.8-3-2.4-4c-1.6-1-3.8-1.6-6.9-1.6c-4.7,0-9.9,1.1-15.6,3.4v-13.2c6.1-2,11.7-3,17.3-3c7.6,0,13.3,1.6,17.3,4.7c4,3.1,5.9,8.5,5.9,16v12.3H852.1z M823.7,527.7c0,1.3,0.4,2.3,1.4,3.1c1,0.8,2.3,1.3,3.8,1.3c2.8,0,5.2-0.7,7.4-2.3v-5.9c-1.7-0.6-3.5-0.8-5.7-0.8C825.9,522.9,823.7,524.5,823.7,527.7z"/>
            <path className="logo-st1" d="M884.9,508.9c-0.3,5-0.8,9.3-1.4,13.2c-0.7,3.7-1.6,7.2-2.8,10.5s-3,5.7-5.2,7.4c-2.1,1.7-4.8,2.5-7.8,2.5c-2.4,0-5.1-0.4-7.9-1.4v-12.4c1,0.4,1.7,0.6,2.5,0.6c1.1,0,2.1-0.4,2.8-1.1c0.8-0.7,1.6-1.8,2.1-3.4c0.6-1.6,1.1-3.1,1.4-4.8c0.4-1.7,0.7-3.8,1-6.6c0.3-2.8,0.4-5.2,0.6-7.5c0.1-2.1,0.3-5.1,0.4-8.6h37.9v44.4h-15.7V509h-7.9V508.9z"/>
            <path className="logo-st1" d="M959.9,528.6c0,1.8,1,2.8,3.1,2.8c0.6,0,1.1-0.1,1.7-0.3v9.8c-2.4,1-5,1.4-7.9,1.4c-4.9,0-8.5-1.7-10.6-5c-4.5,3.5-9.8,5.4-15.4,5.4c-4.4,0-8.1-1.3-11-3.7c-3-2.4-4.4-5.8-4.4-10c0-2.7,0.6-5,1.7-6.9c1.1-2,2.7-3.5,4.7-4.5c2-1,4-1.8,6.1-2.3c2.1-0.4,4.4-0.7,6.6-0.7c3.4,0,6.5,0.3,9.6,1v-1.7c0-1.7-0.8-3-2.4-4c-1.6-1-3.8-1.6-6.9-1.6c-4.7,0-9.9,1.1-15.6,3.4v-13.2c6.1-2,11.7-3,17.3-3c7.6,0,13.3,1.6,17.3,4.7c4,3.1,5.9,8.5,5.9,16v12.3H959.9z M931.4,527.7c0,1.3,0.4,2.3,1.4,3.1c1,0.8,2.3,1.3,3.8,1.3c2.8,0,5.2-0.7,7.4-2.3v-5.9c-1.7-0.6-3.5-0.8-5.7-0.8C933.8,522.9,931.4,524.5,931.4,527.7z"/>
            <path className="logo-st1" d="M1017.7,521.3c0,6.8-2.3,12.2-6.8,15.7c-4.5,3.7-10.3,5.5-17.3,5.5c-7.1,0-12.9-2.1-17.4-6.5c-4.5-4.4-6.6-11.3-6.6-20.8c0-14.3,4.5-24.3,13.6-30c3.5-2.3,7.5-3.8,11.9-4.7c4.4-1,8.2-1.7,11.3-2.3c3.3-0.6,5.7-1.7,7.4-3.3V489c-2.1,2-5.7,3.1-10.5,3.7c-4.9,0.6-8.5,1.4-10.7,2.5c-2.1,1-3.8,2.7-5,4.8c-1.3,2.1-1.8,4.2-1.8,6.2c3.4-4.1,7.8-6.2,13.4-6.2c5.5,0,9.9,1.8,13.3,5.7C1016,509.5,1017.7,514.7,1017.7,521.3z M986,518.5c-0.1,0.8-0.3,1.8-0.3,2.8s0.1,2,0.3,2.8c0.1,0.8,0.6,1.8,1,3c0.4,1,1.3,1.8,2.4,2.5c1.1,0.7,2.5,1,4.1,1c1.6,0,3-0.3,4.1-1c1.1-0.7,2-1.6,2.4-2.5c0.4-1,0.8-2,1-3c0.1-0.8,0.3-1.8,0.3-2.8s-0.1-2-0.3-2.8c-0.1-0.8-0.6-1.8-1-3c-0.4-1-1.3-1.8-2.4-2.5c-1.1-0.7-2.5-1-4.1-1c-1.6,0-3,0.3-4.1,1c-1.1,0.7-2,1.6-2.4,2.5C986.6,516.7,986.2,517.7,986,518.5z"/>
            <path className="logo-st1" d="M1045,523.3l9.1-26.4h16.1l-18.5,49.1c-4.4,11.3-11,17-20.4,17c-2.3,0-5-0.4-8.2-1.3v-13c2.1,0.4,4.1,0.7,5.9,0.7c4.1,0,7.2-2.4,9.2-7.1l-20.6-45.4h16.7L1045,523.3z"/>
            <path className="logo-st1" d="M1091.4,541.3h-15.7v-44.4h34.7v13h-18.8v31.4H1091.4z"/>
            <path className="logo-st1" d="M1157.3,528.6c0,1.8,1,2.8,3.1,2.8c0.6,0,1.1-0.1,1.7-0.3v9.8c-2.4,1-4.9,1.4-7.9,1.4c-5,0-8.5-1.7-10.6-5c-4.5,3.5-9.8,5.4-15.4,5.4c-4.4,0-8.1-1.3-11-3.7c-3-2.4-4.4-5.8-4.4-10c0-2.7,0.6-5,1.7-6.9c1.1-2,2.7-3.5,4.7-4.5c2-1,4-1.8,6.1-2.3c2.1-0.4,4.4-0.7,6.7-0.7c3.4,0,6.5,0.3,9.6,1v-1.7c0-1.7-0.8-3-2.4-4c-1.6-1-3.8-1.6-6.9-1.6c-4.7,0-9.9,1.1-15.6,3.4v-13.2c6.1-2,11.7-3,17.3-3c7.6,0,13.3,1.6,17.2,4.7c4,3.1,5.9,8.5,5.9,16v12.3H1157.3z M1128.9,527.7c0,1.3,0.4,2.3,1.4,3.1c1,0.8,2.3,1.3,3.8,1.3c2.8,0,5.2-0.7,7.4-2.3v-5.9c-1.7-0.6-3.5-0.8-5.7-0.8C1131.3,522.9,1128.9,524.5,1128.9,527.7z"/>
            <path className="logo-st0" d="M813.3,587.2h-6.5v-23.1h6.4l7.2,11.5l7.2-11.5h6.4v23.1h-6.4v-13.6l-5.4,8.7h-3.3l-5.4-8.7v13.6H813.3z"/>
            <path className="logo-st0" d="M838.5,575.6c0-2.1,0.3-3.9,1.1-5.6c0.8-1.6,1.6-2.9,2.9-3.8c1.1-1,2.5-1.6,3.8-2.1c1.3-0.5,2.6-0.7,4.1-0.7c2.3,0,4.3,0.5,6.1,1.3c1.8,0.8,2.9,2,3.8,3.3c0.8,1.3,1.3,2.9,1.6,4.6c0.3,1.6,0.2,3.4-0.3,5.1h-16.4c0.3,1.6,1.3,2.8,2.8,3.6c1.5,0.8,3.3,1.1,5.4,1.1c2.6,0,4.9-0.5,7-1.5v5.2c-2.3,1-5.1,1.5-8.5,1.5c-3.9,0-7-1.1-9.7-3.3C839.7,582.4,838.5,579.5,838.5,575.6z M855.5,573.4c0.2-1-0.2-2.1-1-3.3c-0.8-1.1-2.1-1.6-3.9-1.6c-1.5,0-2.8,0.5-3.8,1.3c-1,0.8-1.6,2.1-1.6,3.6H855.5z"/>
            <path className="logo-st0" d="M870.1,593.4h-6.2v-11.3h3.3c2.5-4.3,3.6-10.1,3.4-18h19v18h3.4v11.3h-6.2v-6.1h-16.7V593.4z M876.6,569.2c-0.2,5.2-1,9.7-2.6,12.9h8.8v-12.9H876.6z"/>
          </svg>
        </div>
        
        {user ? (
          <div className="user-greeting">
            <p>{t('mainPage.welcome')}, {user.first_name}!</p>
          </div>
        ) : (
          <div className="user-greeting">
            <p>{t('mainPage.welcome')}</p>
          </div>
        )}
      </header>

      {/* Основной контент */}
      <main className="main-content">
        <div className="welcome-section">
          <h2>{t('mainPage.title')}</h2>
          <p className="subtitle">{t('mainPage.subtitle')}</p>
        </div>

        {/* Поисковая строка */}
        <div className="search-container">
          <div className="search-input-wrapper">
            <div className="search-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#999" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <input
              type="text"
              className="search-input"
              placeholder="Поиск услуг, врачей, анализов..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyDown={handleKeyDown}
              onClick={(e) => e.stopPropagation()}
            />
            {searchQuery && (
              <button 
                className="search-clear-btn"
                onClick={() => {
                  setSearchQuery('');
                  setShowResults(false);
                }}
              >
                ✕
              </button>
            )}
          </div>
          
          {/* Результаты поиска */}
          {showResults && searchResults.length > 0 && (
            <div className="search-results">
              <div className="search-results-header">
                <span className="results-count">
                  Найдено {searchResults.length} {searchResults.length === 1 ? 'результат' : 
                    searchResults.length > 1 && searchResults.length < 5 ? 'результата' : 'результатов'}
                </span>
              </div>
              <div className="search-results-list">
                {searchResults.map((result, index) => (
                  <div
                    key={result.id}
                    className={`search-result-item ${selectedResultIndex === index ? 'selected' : ''}`}
                    onClick={() => handleResultClick(result)}
                    onMouseEnter={() => setSelectedResultIndex(index)}
                  >
                    <div className="result-content">
                      <div className="result-title">{result.title}</div>
                      <div className="result-category">
                        {result.category === 'section' ? 'Раздел' : 
                         result.category === 'service' ? 'Услуга' : 'Врач'}
                      </div>
                    </div>
                    <div className="result-arrow">→</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {showResults && searchResults.length === 0 && searchQuery && (
            <div className="search-results">
              <div className="no-results">
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="8" x2="12" y2="12"></line>
                  <line x1="12" y1="16" x2="12.01" y2="16"></line>
                </svg>
                <p>Ничего не найдено</p>
                <p className="no-results-hint">
                  Попробуйте другие ключевые слова: "анализы", "рентген", "врач"
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Сетка кнопок */}
        <div className="buttons-grid">
          <button className="service-btn" onClick={onOpenPrice}>
            <span className="btn-icon">
              <img 
                src={`${process.env.PUBLIC_URL}/icons/price.png`}
                alt={t('mainPage.price')}
              />
            </span>
            <span className="btn-text">{t('mainPage.price')}</span>
          </button>

          <button 
            className="service-btn" 
            onClick={() => onOpenHealthCheck && onOpenHealthCheck()}
          >
            <span className="btn-icon">
              <img 
                src={`${process.env.PUBLIC_URL}/icons/checkup.png`}
                alt={t('mainPage.checkup')}
              />
            </span>
            <span className="btn-text">{t('mainPage.checkup')}</span>
          </button>

          {/* Кнопка Прием специалиста */}
          <button 
            className="service-btn" 
            onClick={() => onOpenDoctors && onOpenDoctors()}
          >
            <span className="btn-icon">
              👨‍⚕️
            </span>
            <span className="btn-text">Прием специалиста</span>
          </button>

          <button className="service-btn" onClick={onOpenReview}>
            <span className="btn-icon">
              <img 
                src={`${process.env.PUBLIC_URL}/icons/review.png`}
                alt={t('mainPage.review')}
              />
            </span>
            <span className="btn-text">{t('mainPage.review')}</span>
          </button>

          <button className="service-btn" onClick={onOpenFaq}>
            <span className="btn-icon">
              <img 
                src={`${process.env.PUBLIC_URL}/icons/faq.png`}
                alt={t('mainPage.faq')}
              />
            </span>
            <span className="btn-text">{t('mainPage.faq')}</span>
          </button>

          {/* Кнопка Контакты */}
          <button 
            className="service-btn" 
            onClick={handleOpenContacts}
          >
            <span className="btn-icon">
              <img 
                src={`${process.env.PUBLIC_URL}/icons/contacts.png`}
                alt={t('mainPage.contacts')}
              />
            </span>
            <span className="btn-text">{t('mainPage.contacts')}</span>
          </button>

          <button className="service-btn" onClick={handleOpenSupport}>
            <span className="btn-icon">
              <img 
                src={`${process.env.PUBLIC_URL}/icons/support.png`}
                alt={t('mainPage.support')}
              />
            </span>
            <span className="btn-text">{t('mainPage.support')}</span>
          </button>

          {/* Кнопка смены языка */}
          <button 
            className="service-btn language-btn"
            onClick={() => setShowLanguageModal(true)}
          >
            <span className="btn-icon">
              {getCurrentLanguage().flag}
            </span>
            <span className="btn-text">
              {t('mainPage.lang')}
            </span>
          </button>
        </div>
      </main>

      {/* Футер */}
      <footer className="footer">
        <p>AlabugaMed - Ваше здоровье в надёжных руках</p>
        <p className="footer-info">Круглосуточная поддержка • Лицензированная клиника</p>
      </footer>

      {/* Модальное окно выбора языка */}
      {showLanguageModal && (
        <div className="language-modal-overlay" onClick={() => setShowLanguageModal(false)}>
          <div className="language-modal" onClick={(e) => e.stopPropagation()}>
            <div className="language-modal-header">
              <h3>Выберите язык</h3>
              <button 
                className="modal-close-btn"
                onClick={() => setShowLanguageModal(false)}
              >
                ✕
              </button>
            </div>
            
            <div className="language-modal-body">
              {languages.map((language) => (
                <button
                  key={language.code}
                  className={`language-modal-option ${i18n.language === language.code ? 'active' : ''}`}
                  onClick={() => changeLanguage(language.code)}
                >
                  <div className="language-option-content">
                    <span className="language-flag-big">{language.flag}</span>
                    <div className="language-info">
                      <span className="language-name-modal">{language.name}</span>
                      {i18n.language === language.code && (
                        <span className="language-current-badge">Текущий</span>
                      )}
                    </div>
                  </div>
                  {i18n.language === language.code && (
                    <span className="language-selected-icon">✓</span>
                  )}
                </button>
              ))}
            </div>
            
            <div className="language-modal-footer">
              <button 
                className="modal-cancel-btn"
                onClick={() => setShowLanguageModal(false)}
              >
                Отмена
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MainPage;