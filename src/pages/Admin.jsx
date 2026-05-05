import React, { useState } from 'react';
import { Home, Users, BarChart2, MessageSquare, Settings, LogOut, Download } from 'lucide-react';
import styles from './Admin.module.css';

const Admin = () => {
  const [auth, setAuth] = useState(true); // Default to true for demo purposes to see the UI immediately

  if (!auth) {
    return (
      <div style={{padding: '2rem'}}>
        <h2>Admin Login</h2>
        <button onClick={() => setAuth(true)} style={{padding: '10px', background: 'var(--accent)', color: 'white'}}>Login (Demo)</button>
      </div>
    );
  }

  return (
    <div className={styles.adminLayout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarTitle}>Admin panel</div>
        <button className={styles.navItem}><Home size={20} /> Asosiy</button>
        <button className={`${styles.navItem} ${styles.active}`}><Users size={20} /> Foydalanuvchilar</button>
        <button className={styles.navItem}><BarChart2 size={20} /> Taomlar statistikasi</button>
        <button className={styles.navItem}><MessageSquare size={20} /> Xabarlar</button>
        <button className={styles.navItem}><Settings size={20} /> Sozlamalar</button>
        
        <div style={{marginTop: 'auto'}}>
          <button className={styles.navItem} onClick={() => window.history.back()}><LogOut size={20} /> Chiqish</button>
        </div>
      </aside>

      {/* Main Content */}
      <main className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Foydalanuvchilar statistikasi</h1>
          <button className={styles.exportBtn}>
            <Download size={16} /> Excelga eksport
          </button>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statCardTitle}>Jami foydalanuvchilar</div>
            <div className={styles.statCardValue}>12 458</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statCardTitle}>Bugun kirganlar</div>
            <div className={styles.statCardValue}>1 254</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statCardTitle}>Bugun chiqqanlar</div>
            <div className={styles.statCardValue}>1 102</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statCardTitle}>Onlayn foydalanuvchilar</div>
            <div className={styles.statCardValue}>312</div>
          </div>
        </div>

        <div className={styles.chartsContainer}>
          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Kirishlar statistikasi (Oxirgi 7 kun)</h3>
            <div className={styles.mockChart}>
              <svg viewBox="0 0 100 50" preserveAspectRatio="none">
                <path d="M0,40 Q10,20 20,30 T40,10 T60,20 T80,5 T100,20" fill="none" stroke="var(--accent-green)" strokeWidth="2" />
              </svg>
            </div>
          </div>

          <div className={styles.chartCard}>
            <h3 className={styles.chartTitle}>Eng ko'p ko'rilgan taomlar</h3>
            <ul style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
              <li style={{display: 'flex', justifyContent: 'space-between'}}><span>🍲 Tovuqli guruch palov</span> <strong>8 456</strong></li>
              <li style={{display: 'flex', justifyContent: 'space-between'}}><span>🍝 Lag'mon</span> <strong>6 321</strong></li>
              <li style={{display: 'flex', justifyContent: 'space-between'}}><span>🥟 Manti</span> <strong>4 987</strong></li>
              <li style={{display: 'flex', justifyContent: 'space-between'}}><span>🍳 Kartoshkali omlet</span> <strong>3 654</strong></li>
              <li style={{display: 'flex', justifyContent: 'space-between'}}><span>🥗 Salat Sezar</span> <strong>3 210</strong></li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
