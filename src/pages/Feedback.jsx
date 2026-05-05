import React, { useState } from 'react';
import Header from '../components/Header';
import { useLanguage } from '../context/LanguageContext';

const Feedback = () => {
  const { t } = useLanguage();
  const [msg, setMsg] = useState('');
  const [status, setStatus] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (!msg.trim()) return;
    
    setStatus('Yuborilmoqda...');
    
    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    
    if (!botToken || !chatId || botToken.includes('YOUR_')) {
      console.warn('Telegram bot credentials are not set in .env');
      setStatus('Yuborildi! (Mock - .env sozlanmagan)');
      setMsg('');
      setTimeout(() => setStatus(''), 3000);
      return;
    }

    const userName = 'Akbar'; // Should be from auth context in real usage
    const timestamp = new Date().toLocaleString();
    const text = `New feedback from: ${userName}\nTime: ${timestamp}\nMessage: ${msg}`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
        })
      });

      if (response.ok) {
        setStatus('Yuborildi!');
        setMsg('');
      } else {
        setStatus('Xatolik yuz berdi. Qayta urinib ko\'ring.');
      }
    } catch (error) {
      console.error('Error sending message to Telegram:', error);
      setStatus('Xatolik yuz berdi.');
    }
    
    setTimeout(() => setStatus(''), 3000);
  };

  return (
    <div className="container app-wrapper">
      <Header />
      <main>
        <h2>{t('feedback')}</h2>
        <form onSubmit={submit} style={{display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1rem', maxWidth: '400px'}}>
          <textarea 
            value={msg} 
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Fikringizni qoldiring..."
            style={{padding: '1rem', borderRadius: '8px', minHeight: '120px', backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border)'}}
          />
          <button type="submit" style={{padding: '0.75rem', backgroundColor: 'var(--accent)', color: 'white', borderRadius: '8px', fontWeight: 'bold'}}>
            Yuborish
          </button>
          {status && <p style={{color: 'var(--success)'}}>{status}</p>}
        </form>
      </main>
    </div>
  );
};

export default Feedback;
