import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const translations = {
  uz: {
    welcome: "Boridan Taom'ga Xush Kelibsiz",
    login_google: "Google orqali kirish",
    login_facebook: "Facebook orqali kirish",
    select_language: "Tilni tanlang",
    greeting: "Salom",
    meal_time: "Ovqatlanish vaqti",
    breakfast: "Nonushta",
    lunch: "Tushlik",
    dinner: "Kechki ovqat",
    cuisine: "Oshxona turi",
    uzbek: "O'zbek",
    italian: "Italyan",
    turkish: "Turk",
    korean: "Koreys",
    difficulty: "Qiyinchilik",
    easy: "Oson",
    medium: "O'rta",
    hard: "Qiyin",
    time: "Vaqt",
    ingredients: "Bor masalliqlar",
    find_meals: "Taom izlash",
    results: "Mos keluvchi taomlar",
    mins: "daq",
    save_meal: "Saqlash",
    missing_ingredients: "Yetishmayotgan masalliqlar",
    order: "Buyurtma berish",
    history: "Tarix",
    profile: "Profil",
    salads: "Salatlar",
    desserts: "Shirinliklar",
    weather_hot: "Issiq",
    weather_cold: "Sovuq",
    logout: "Chiqish",
    feedback: "Fikr qoldirish",
    admin: "Foydalanuvchilar (Admin)",
    steps: "Qadamlar"
  },
  ru: {
    welcome: "Добро пожаловать в Boridan Taom",
    login_google: "Войти через Google",
    login_facebook: "Войти через Facebook",
    select_language: "Выберите язык",
    greeting: "Привет",
    meal_time: "Время приема пищи",
    breakfast: "Завтрак",
    lunch: "Обед",
    dinner: "Ужин",
    cuisine: "Кухня",
    uzbek: "Узбекская",
    italian: "Итальянская",
    turkish: "Турецкая",
    korean: "Корейская",
    difficulty: "Сложность",
    easy: "Легко",
    medium: "Средне",
    hard: "Сложно",
    time: "Время",
    ingredients: "Имеющиеся ингредиенты",
    find_meals: "Найти блюда",
    results: "Подходящие блюда",
    mins: "мин",
    save_meal: "Сохранить",
    missing_ingredients: "Недостающие ингредиенты",
    order: "Заказать",
    history: "История",
    profile: "Профиль",
    salads: "Салаты",
    desserts: "Десерты",
    weather_hot: "Жарко",
    weather_cold: "Холодно",
    logout: "Выйти",
    feedback: "Оставить отзыв",
    admin: "Пользователи (Админ)",
    steps: "Шаги"
  },
  en: {
    welcome: "Welcome to Boridan Taom",
    login_google: "Login with Google",
    login_facebook: "Login with Facebook",
    select_language: "Select Language",
    greeting: "Hello",
    meal_time: "Meal Time",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    cuisine: "Cuisine",
    uzbek: "Uzbek",
    italian: "Italian",
    turkish: "Turkish",
    korean: "Korean",
    difficulty: "Difficulty",
    easy: "Easy",
    medium: "Medium",
    hard: "Hard",
    time: "Time",
    ingredients: "Available Ingredients",
    find_meals: "Find Meals",
    results: "Matching Meals",
    mins: "mins",
    save_meal: "Save",
    missing_ingredients: "Missing Ingredients",
    order: "Order",
    history: "History",
    profile: "Profile",
    salads: "Salads",
    desserts: "Desserts",
    weather_hot: "Hot",
    weather_cold: "Cold",
    logout: "Logout",
    feedback: "Leave Feedback",
    admin: "Users (Admin)",
    steps: "Steps"
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('en');

  useEffect(() => {
    const saved = localStorage.getItem('boridan-lang');
    if (saved) setLang(saved);
  }, []);

  const changeLang = (newLang) => {
    setLang(newLang);
    localStorage.setItem('boridan-lang', newLang);
  };

  const t = (key) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, changeLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
