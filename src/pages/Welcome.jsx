import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import styles from './Welcome.module.css';

const Welcome = () => {
  const { lang, changeLang, t } = useLanguage();
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (provider) => {
    // Mock login
    login("Azizbek", provider); // using a mock name
    navigate('/home');
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Boridan Taom</h1>
      
      <div className={styles.section}>
        <div className={styles.langSelector}>
          <h3>{t('select_language')}</h3>
          <button className={`${styles.btn} ${lang === 'uz' ? styles.active : ''}`} onClick={() => changeLang('uz')}>O'zbek</button>
          <button className={`${styles.btn} ${lang === 'ru' ? styles.active : ''}`} onClick={() => changeLang('ru')}>Русский</button>
          <button className={`${styles.btn} ${lang === 'en' ? styles.active : ''}`} onClick={() => changeLang('en')}>English</button>
        </div>

        <div className={styles.loginBtns}>
          <button className={`${styles.loginBtn} ${styles.google}`} onClick={() => handleLogin('google')}>
            {t('login_google')}
          </button>
          <button className={`${styles.loginBtn} ${styles.facebook}`} onClick={() => handleLogin('facebook')}>
            {t('login_facebook')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
