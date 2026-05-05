import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import RecipeCard from '../components/RecipeCard';
import { useAuth } from '../context/AuthContext';
import { useUserData } from '../context/UserContext';
import { useLanguage } from '../context/LanguageContext';
import recipesData from '../data/recipes.json';
import { ChevronRight } from 'lucide-react';
import styles from './Profile.module.css';

const Profile = () => {
  const { user, logout } = useAuth();
  const { savedMeals, history } = useUserData();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getSavedRecipes = () => recipesData.filter(r => savedMeals.includes(r.id));
  const getHistoryRecipes = () => history.map(id => recipesData.find(r => r.id === id)).filter(Boolean);

  if (!user) return <div className="container">Please log in.</div>;

  return (
    <div className="container app-wrapper">
      <Header />
      <main style={{paddingBottom: '100px'}}>
        
        <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem'}}>
          <div style={{width: 60, height: 60, borderRadius: '50%', backgroundColor: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)'}}>
            {user.name.charAt(0)}
          </div>
          <div>
            <h2 style={{fontSize: '1.25rem', fontWeight: 700}}>{user.name} Chichqoq</h2>
            <p style={{color: 'var(--text-secondary)', fontSize: '0.875rem'}}>akbar@example.com</p>
          </div>
        </div>

        <div className={styles.section}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
             <h3 className={styles.sectionTitle}>Saqlangan taomlarim</h3>
             <button style={{color: 'var(--accent-green)', fontWeight: 500, fontSize: '0.875rem'}}>Barchasi</button>
          </div>
          {savedMeals.length > 0 ? (
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {getSavedRecipes().slice(0,3).map(r => <RecipeCard key={`saved-${r.id}`} recipe={r} variant="list" />)}
            </div>
          ) : (
            <p className={styles.empty}>No saved meals yet.</p>
          )}
        </div>

        <div className={styles.section} style={{marginTop: '2rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
             <h3 className={styles.sectionTitle}>Tarixim</h3>
             <button style={{color: 'var(--accent-green)', fontWeight: 500, fontSize: '0.875rem'}}>Barchasi</button>
          </div>
          {history.length > 0 ? (
            <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              {getHistoryRecipes().slice(0,3).map((r, i) => <RecipeCard key={`hist-${r.id}-${i}`} recipe={r} variant="list" />)}
            </div>
          ) : (
            <p className={styles.empty}>Your cooking history is empty.</p>
          )}
        </div>

        <div style={{marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '0.5rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border)'}}>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>🌐 Til / Language</span>
            <span style={{color: 'var(--text-secondary)'}}>O'zbekcha <ChevronRight size={16}/></span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border)'}}>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>⚙️ Sozlamalar</span>
            <ChevronRight size={16} color="var(--text-secondary)"/>
          </div>
          <button onClick={handleLogout} style={{display: 'flex', justifyContent: 'space-between', padding: '1rem', backgroundColor: 'var(--bg-secondary)', borderRadius: '12px', border: '1px solid var(--border)', color: 'var(--danger)', marginTop: '1rem'}}>
            <span style={{display: 'flex', alignItems: 'center', gap: '8px'}}>🚪 Chiqish</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export default Profile;
