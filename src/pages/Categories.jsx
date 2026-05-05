import React from 'react';
import Header from '../components/Header';
import RecipeCard from '../components/RecipeCard';
import { useLanguage } from '../context/LanguageContext';
import recipesData from '../data/recipes.json';

const Categories = () => {
  const { t } = useLanguage();
  
  const salads = recipesData.filter(r => r.category === 'salad');
  const desserts = recipesData.filter(r => r.category === 'dessert');

  return (
    <div className="container app-wrapper">
      <Header />
      <main>
        <h2 style={{marginBottom: '1rem'}}>{t('salads')}</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem', marginBottom: '2rem'}}>
          {salads.map(r => <RecipeCard key={r.id} recipe={r} />)}
          {salads.length === 0 && <p>No salads available.</p>}
        </div>

        <h2 style={{marginBottom: '1rem'}}>{t('desserts')}</h2>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem'}}>
          {desserts.map(r => <RecipeCard key={r.id} recipe={r} />)}
          {desserts.length === 0 && <p>No desserts available.</p>}
        </div>
      </main>
    </div>
  );
};

export default Categories;
