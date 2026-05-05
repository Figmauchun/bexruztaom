import React from 'react';
import { Check } from 'lucide-react';
import styles from './IngredientToggle.module.css';

const IngredientToggle = ({ ingredient, icon, isSelected, onToggle }) => {
  return (
    <div 
      className={`${styles.card} ${isSelected ? styles.selected : ''}`} 
      onClick={onToggle}
    >
      <div className={styles.checkbox}>
        {isSelected && <Check size={14} strokeWidth={3} />}
      </div>
      <div className={styles.icon}>{icon || '🥔'}</div>
      <span className={styles.label}>{ingredient}</span>
    </div>
  );
};

export default IngredientToggle;
