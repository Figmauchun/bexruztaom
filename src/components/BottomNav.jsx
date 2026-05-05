import React from 'react';
import { Home, Heart, Clock, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import styles from './BottomNav.module.css';

const BottomNav = () => {
  const location = useLocation();

  const links = [
    { path: '/home', icon: Home, label: 'Bosh sahifa' },
    { path: '/profile', icon: Heart, label: 'Saqlanganlar' }, // Assuming saved is in profile
    { path: '/profile', icon: Clock, label: 'Tarixim' },
    { path: '/profile', icon: User, label: 'Profil' },
  ];

  return (
    <nav className={styles.bottomNav}>
      {links.map((link, idx) => {
        const Icon = link.icon;
        const isActive = location.pathname === link.path; // simplified
        return (
          <Link key={idx} to={link.path} className={`${styles.navItem} ${isActive ? styles.active : ''}`}>
            <Icon size={24} />
            <span>{link.label}</span>
          </Link>
        )
      })}
    </nav>
  );
};

export default BottomNav;
