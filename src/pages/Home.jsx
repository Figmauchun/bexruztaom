import React, { useState } from 'react';
import Header from '../components/Header';
import { useLanguage } from '../context/LanguageContext';
import { useNavigate } from 'react-router-dom';
import IngredientToggle from '../components/IngredientToggle';
import { Search, Flame, Users, Clock } from 'lucide-react';
import styles from './Home.module.css';

const INGREDIENTS_DB = [
  { id: 'kartoshka', label: 'Kartoshka', category: 'Sabzavotlar', icon: '🥔' },
  { id: 'piyoz', label: 'Piyoz', category: 'Sabzavotlar', icon: '🧅' },
  { id: 'sabzi', label: 'Sabzi', category: 'Sabzavotlar', icon: '🥕' },
  { id: 'pomidor', label: 'Pomidor', category: 'Sabzavotlar', icon: '🍅' },
  { id: 'boding', label: 'Boding', category: 'Sabzavotlar', icon: '🥒' },
  { id: 'tuxum', label: 'Tuxum', category: 'Sut mahsulotlari', icon: '🥚' },
  { id: 'tovuq_goshti', label: "Tovuq go'shti", category: "Go'sht", icon: '🍗' },
  { id: 'mol_goshti', label: "Mol go'shti", category: "Go'sht", icon: '🥩' },
  { id: 'guruch', label: 'Guruch', category: 'Hammasi', icon: '🍚' },
  { id: 'makaron', label: 'Makaron', category: 'Hammasi', icon: '🍝' },
  { id: 'un', label: 'Un', category: 'Hammasi', icon: '🌾' },
  { id: 'qatiq', label: 'Qatiq', category: 'Sut mahsulotlari', icon: '🥛' },
  { id: 'sut', label: 'Sut', category: 'Sut mahsulotlari', icon: '🥛' },
  { id: 'pishloq', label: 'Pishloq', category: 'Sut mahsulotlari', icon: '🧀' },
  { id: 'yog', label: "Yog'", category: 'Hammasi', icon: '🧈' },
  { id: 'sarimsoq', label: 'Sarimsoq', category: 'Sabzavotlar', icon: '🧄' },
];

const Home = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Hammasi');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIngredients, setSelectedIngredients] = useState([]);

  const tabs = ['Hammasi', 'Sabzavotlar', "Go'sht", 'Sut mahsulotlari'];

  const filteredIngredients = INGREDIENTS_DB.filter(ing => {
    const matchesTab = activeTab === 'Hammasi' || ing.category === activeTab;
    const matchesSearch = ing.label.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const toggleIngredient = (id) => {
    setSelectedIngredients(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleFindMeals = () => {
    // Navigate to results page with selected ingredients (for MVP, we'll just go to Categories to show results or a new Results route)
    // We can use a query param or state. Let's just navigate to a generic results view.
    navigate('/categories');
  };

  return (
    <div className="container app-wrapper">
      <Header />
      <main className={styles.home}>
        
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroLeft}>
            <span className={styles.badge}>Smart oshpaz yordamchisi</span>
            <h1 className={styles.heroTitle}>Uyda bor masalliqlardan <span>eng mazali taomlar</span></h1>
            <p className={styles.heroDesc}>
              Masalliqlaringizni tanlang, biz sizga mos taomlarni topib beramiz va bosqichma-bosqich tayyorlashda yordam beramiz.
            </p>
            <div className={styles.heroActions}>
              <button className={styles.btnPrimary} onClick={() => window.scrollTo({top: 800, behavior: 'smooth'})}>Taom tanlashni boshlash</button>
              <button className={styles.btnSecondary} onClick={() => navigate('/categories')}>Salatlar va shirinliklar</button>
            </div>
            
            <div className={styles.stats}>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><Flame size={20} /></div>
                <div>
                  <span className={styles.statValue}>4 500+</span>
                  <span className={styles.statLabel}>Taomlar</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><Users size={20} /></div>
                <div>
                  <span className={styles.statValue}>50 000+</span>
                  <span className={styles.statLabel}>Foydalanuvchilar</span>
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statIcon}><Clock size={20} /></div>
                <div>
                  <span className={styles.statValue}>Oson va tez</span>
                  <span className={styles.statLabel}>Tayyorlash</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.heroImage}>
            <img src="https://images.unsplash.com/photo-1590593162201-f67611a18b87?q=80&w=600&auto=format&fit=crop" alt="Plov" />
          </div>
        </section>

        {/* Ingredient Selector Section */}
        <section className={styles.selectorSection} id="selector">
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Masalliqlaringizni tanlang</h2>
            <div className={styles.searchBar}>
              <Search size={18} color="var(--text-secondary)" />
              <input 
                type="text" 
                className={styles.searchInput} 
                placeholder="Qidirish..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className={styles.tabs}>
            {tabs.map(tab => (
              <button 
                key={tab} 
                className={`${styles.tab} ${activeTab === tab ? styles.active : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={styles.ingredientsGrid}>
            {filteredIngredients.map(ing => (
              <IngredientToggle 
                key={ing.id} 
                ingredient={ing.label} 
                icon={ing.icon}
                isSelected={selectedIngredients.includes(ing.id)} 
                onToggle={() => toggleIngredient(ing.id)} 
              />
            ))}
          </div>

          <button className={styles.findBtn} onClick={handleFindMeals}>
            Taomlarni topish ({selectedIngredients.length})
          </button>
        </section>

      </main>
    </div>
  );
};

export default Home;
