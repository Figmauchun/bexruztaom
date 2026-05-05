import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, TrendingUp, Heart } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useUserData } from '../context/UserContext';
import styles from './RecipeCard.module.css';

const RecipeCard = ({ recipe, variant = 'list' }) => {
  const { t } = useLanguage();
  const { savedMeals, saveMeal, removeSavedMeal } = useUserData();

  const isSaved = savedMeals.includes(recipe.id);

  const toggleSave = (e) => {
    e.preventDefault(); // Prevent navigating to detail page
    if (isSaved) removeSavedMeal(recipe.id);
    else saveMeal(recipe.id);
  };

  return (
    <Link to={`/recipe/${recipe.id}`} className={`${styles.card} ${styles[variant]}`}>
      <div className={styles.imageContainer}>
        <img src={recipe.image} alt={recipe.name} className={styles.image} loading="lazy" />
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{recipe.name}</h3>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <Clock size={14} />
            <span>{recipe.time} {t('mins')}</span>
          </div>
          <div className={styles.metaItem} style={{color: 'var(--accent-green)'}}>
            <TrendingUp size={14} />
            <span>{t(recipe.difficulty)}</span>
          </div>
        </div>
      </div>

      <button className={`${styles.heartBtn} ${isSaved ? styles.saved : ''}`} onClick={toggleSave}>
        <Heart size={20} fill={isSaved ? "currentColor" : "none"} />
      </button>
    </Link>
  );
};

export default RecipeCard;
