import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useLanguage } from '../context/LanguageContext';
import { useUserData } from '../context/UserContext';
import recipesData from '../data/recipes.json';
import { ArrowLeft, Heart, Clock, TrendingUp, Users, ShoppingCart } from 'lucide-react';
import styles from './RecipeDetail.module.css';

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { savedMeals, saveMeal, removeSavedMeal, addToHistory } = useUserData();
  const [activeTab, setActiveTab] = useState('Tayyorlash');
  
  const recipe = recipesData.find(r => r.id === id);
  const isSaved = savedMeals.includes(id);

  useEffect(() => {
    if (recipe) addToHistory(recipe.id);
  }, [recipe, addToHistory]);

  if (!recipe) return <div className="container">Recipe not found</div>;

  const toggleSave = () => {
    if (isSaved) removeSavedMeal(id);
    else saveMeal(id);
  };

  return (
    <div className="container app-wrapper">
      <main style={{paddingBottom: '100px'}}>
        <div className={styles.header}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <ArrowLeft size={20} /> Orqaga
          </button>
          <button className={styles.heartBtn} onClick={toggleSave}>
            <Heart size={24} fill={isSaved ? "currentColor" : "none"} />
          </button>
        </div>

        <h1 className={styles.title}>{recipe.name}</h1>

        <div className={styles.statsRow}>
          <div className={styles.stat}>
            <Clock size={20} className={styles.statIcon} />
            <span className={styles.statValue}>{recipe.time} daqiqa</span>
            <span className={styles.statLabel}>Vaqt</span>
          </div>
          <div className={styles.stat}>
            <TrendingUp size={20} className={styles.statIcon} />
            <span className={styles.statValue}>{t(recipe.difficulty)}</span>
            <span className={styles.statLabel}>Qiyinchilik</span>
          </div>
          <div className={styles.stat}>
            <Users size={20} className={styles.statIcon} />
            <span className={styles.statValue}>4 porsiya</span>
            <span className={styles.statLabel}>Porsiya</span>
          </div>
        </div>

        <div className={styles.tabs}>
          {['Tarkibi', 'Tayyorlash', 'Taymer'].map(tab => (
            <button 
              key={tab} 
              className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'Tayyorlash' && (
          <div className={styles.stepsContainer}>
            {recipe.steps.map((step, idx) => (
              <div key={idx} className={styles.step}>
                <div className={styles.stepNumber}>{idx + 1}</div>
                <div className={styles.stepContent}>
                  <p className={styles.stepText}>{step.instruction}</p>
                </div>
                {step.time && (
                  <div className={styles.stepTime}>
                    {step.time} daqiqa
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Tarkibi' && (
          <div className={styles.missingSection}>
            <h3 className={styles.missingTitle}>Yetishmayotgan masalliqlar</h3>
            <p className={styles.missingSubtitle}>Bu taom uchun quyidagi masalliqlar sizda yo'q:</p>
            
            <div className={styles.missingList}>
              <div className={styles.missingItem}><span className={styles.missingIcon}>🌶️</span> Ziravorlar to'plami</div>
              <div className={styles.missingItem}><span className={styles.missingIcon}>🧈</span> Yog'</div>
              <div className={styles.missingItem}><span className={styles.missingIcon}>🍇</span> Mayiz</div>
            </div>

            <div className={styles.orderButtons}>
              <button className={styles.btnUzum}>
                Uzum Market'da buyurtma qilish
                <span style={{background: '#7e22ce', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '0.75rem'}}>uzum</span>
              </button>
              <button className={styles.btnKorzinka}>
                Korzinka'da buyurtma qilish
                <ShoppingCart size={18} />
              </button>
            </div>

            <div style={{marginTop: '2rem'}}>
              <h3 className={styles.missingTitle}>Tayyor taom buyurtma qilish</h3>
              <p className={styles.missingSubtitle}>Pishirishni xohlamasangiz, tayyor holda buyurtma qiling.</p>
              <button className={styles.btnCafe}>Kafe va restoranlardan buyurtma</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default RecipeDetail;
