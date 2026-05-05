import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { Sun, Moon, Bell, Leaf, CloudRain, Cloud } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  const { user } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const location = useLocation();
  const [weather, setWeather] = useState({ temp: 26, condition: 'Quyoshli', icon: <Sun size={24} color="#f59e0b" /> });

  useEffect(() => {
    // Try to get actual weather
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
          const data = await res.json();
          if (data && data.current_weather) {
            const temp = Math.round(data.current_weather.temperature);
            let icon = <Sun size={24} color="#f59e0b" />;
            let condition = 'Quyoshli';
            if (data.current_weather.weathercode > 50) {
              icon = <CloudRain size={24} color="#3b82f6" />;
              condition = "Yomg'ir";
            } else if (data.current_weather.weathercode > 1) {
              icon = <Cloud size={24} color="#94a3b8" />;
              condition = "Bulutli";
            }
            setWeather({ temp, condition, icon });
          }
        } catch (error) {
          console.error("Weather fetch failed", error);
        }
      }, () => {
        console.log("Geolocation denied, using default");
      });
    }
  }, []);

  const navLinks = [
    { path: '/home', label: 'Bosh sahifa' },
    { path: '/categories', label: 'Salatlar' },
    { path: '/categories', label: 'Shirinliklar' },
    { path: '/profile', label: 'Saqlanganlar' },
    { path: '/profile', label: 'Tarixim' },
    { path: '/feedback', label: 'Aloqa' },
  ];

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link to="/home" className={styles.logo}>
          <div className={styles.logoIcon}><Leaf size={20} /></div>
          Boridan Taom
        </Link>
        
        <nav className={styles.nav}>
          {navLinks.map((link, idx) => (
            <Link 
              key={idx} 
              to={link.path} 
              className={`${styles.navLink} ${location.pathname === link.path ? styles.active : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className={styles.right}>
        <div className={styles.weatherWidget}>
          {weather.icon}
          <div>
            <span>{weather.temp}°C</span>
            <span className={styles.weatherLocation}>{weather.condition}</span>
          </div>
        </div>

        <button className={styles.iconButton} onClick={toggleTheme} aria-label="Toggle Theme">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <button className={styles.iconButton}>
          <Bell size={20} />
        </button>

        {user ? (
          <div className={styles.userProfile}>
            <span>{user.name}</span>
            <div className={styles.avatar}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        ) : (
          <Link to="/" style={{fontWeight: 600, color: 'var(--accent)'}}>Kirish</Link>
        )}
      </div>
    </header>
  );
};

export default Header;
