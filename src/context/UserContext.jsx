import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUserData = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
  const [savedMeals, setSavedMeals] = useState([]);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const sMeals = localStorage.getItem('boridan-saved');
    if (sMeals) setSavedMeals(JSON.parse(sMeals));

    const sHist = localStorage.getItem('boridan-history');
    if (sHist) setHistory(JSON.parse(sHist));
  }, []);

  const saveMeal = (mealId) => {
    const updated = [...savedMeals, mealId];
    setSavedMeals(updated);
    localStorage.setItem('boridan-saved', JSON.stringify(updated));
  };

  const removeSavedMeal = (mealId) => {
    const updated = savedMeals.filter(id => id !== mealId);
    setSavedMeals(updated);
    localStorage.setItem('boridan-saved', JSON.stringify(updated));
  };

  const addToHistory = (mealId) => {
    const updated = [mealId, ...history.filter(id => id !== mealId)].slice(0, 50); // keep last 50
    setHistory(updated);
    localStorage.setItem('boridan-history', JSON.stringify(updated));
  };

  return (
    <UserContext.Provider value={{ savedMeals, saveMeal, removeSavedMeal, history, addToHistory }}>
      {children}
    </UserContext.Provider>
  );
};
