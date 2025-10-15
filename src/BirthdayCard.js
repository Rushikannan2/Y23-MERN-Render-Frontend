import React, { useState, useEffect } from 'react';
import './BirthdayCard.css';

const BirthdayCard = () => {
  const [name, setName] = useState('Special Someone');
  const [message, setMessage] = useState('Wishing you a day filled with joy, laughter, and all the happiness in the world! 🎂✨');
  const [theme, setTheme] = useState('sunrise');
  const [floatingEmojis, setFloatingEmojis] = useState([]);

  const themes = {
    sunrise: {
      background: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 50%, #fecfef 100%)',
      primary: '#ff6b6b',
      secondary: '#ffd93d',
      text: '#2c3e50'
    },
    sky: {
      background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 50%, #a29bfe 100%)',
      primary: '#0984e3',
      secondary: '#00b894',
      text: '#2d3436'
    },
    lavender: {
      background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 50%, #d299c2 100%)',
      primary: '#6c5ce7',
      secondary: '#fd79a8',
      text: '#2d3436'
    }
  };

  const emojis = ['🎉', '🎈', '✨', '🎂', '🎁', '🌟', '💫', '🎊', '🦄', '🌈'];

  useEffect(() => {
    const createFloatingEmoji = () => {
      const newEmoji = {
        id: Date.now() + Math.random(),
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        x: Math.random() * 100,
        y: Math.random() * 100,
        rotation: Math.random() * 360,
        scale: 0.5 + Math.random() * 0.5
      };
      setFloatingEmojis(prev => [...prev.slice(-15), newEmoji]);
    };

    const interval = setInterval(createFloatingEmoji, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleSendWish = () => {
    alert('🎉 Your birthday wish has been sent! 🎂✨');
  };

  const handleDownloadCard = () => {
    alert('💌 Card downloaded! Share the joy! 🎈');
  };

  const currentTheme = themes[theme];

  return (
    <div className="birthday-container" style={{ background: currentTheme.background }}>
      {/* Floating Emojis */}
      {floatingEmojis.map(emoji => (
        <div
          key={emoji.id}
          className="floating-emoji"
          style={{
            left: `${emoji.x}%`,
            top: `${emoji.y}%`,
            transform: `rotate(${emoji.rotation}deg) scale(${emoji.scale})`,
            color: currentTheme.primary
          }}
        >
          {emoji.emoji}
        </div>
      ))}

      <div className="birthday-card">
        {/* Glowing Title */}
        <h1 className="glowing-title" style={{ color: currentTheme.primary }}>
          Happy Birthday {name}! 🎂
        </h1>

        {/* Personalized Message */}
        <div className="message-container">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="message-input"
            style={{ 
              borderColor: currentTheme.primary,
              color: currentTheme.text,
              background: 'rgba(255, 255, 255, 0.9)'
            }}
            placeholder="Write your birthday message here..."
          />
        </div>

        {/* Name Input */}
        <div className="name-input-container">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="name-input"
            style={{ 
              borderColor: currentTheme.primary,
              color: currentTheme.text,
              background: 'rgba(255, 255, 255, 0.9)'
            }}
            placeholder="Enter birthday person's name"
          />
        </div>

        {/* Interactive Buttons */}
        <div className="button-container">
          <button 
            className="action-button send-wish"
            onClick={handleSendWish}
            style={{ 
              background: currentTheme.primary,
              color: 'white'
            }}
          >
            💌 Send Wish
          </button>
          
          <button 
            className="action-button download-card"
            onClick={handleDownloadCard}
            style={{ 
              background: currentTheme.secondary,
              color: 'white'
            }}
          >
            📱 Download Card
          </button>
        </div>

        {/* Theme Selector */}
        <div className="theme-selector">
          <h3 style={{ color: currentTheme.text }}>Choose Theme:</h3>
          <div className="theme-buttons">
            {Object.keys(themes).map(themeName => (
              <button
                key={themeName}
                className={`theme-button ${theme === themeName ? 'active' : ''}`}
                onClick={() => setTheme(themeName)}
                style={{
                  background: theme === themeName ? currentTheme.primary : 'rgba(255, 255, 255, 0.7)',
                  color: theme === themeName ? 'white' : currentTheme.text
                }}
              >
                {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Birthday Wishes */}
        <div className="wishes-container">
          <h3 style={{ color: currentTheme.text }}>Birthday Wishes:</h3>
          <div className="wishes-grid">
            <div className="wish-item" style={{ background: 'rgba(255, 255, 255, 0.8)' }}>
              <span className="wish-emoji">🎂</span>
              <span style={{ color: currentTheme.text }}>May your day be as sweet as cake!</span>
            </div>
            <div className="wish-item" style={{ background: 'rgba(255, 255, 255, 0.8)' }}>
              <span className="wish-emoji">🌟</span>
              <span style={{ color: currentTheme.text }}>Shine bright like the star you are!</span>
            </div>
            <div className="wish-item" style={{ background: 'rgba(255, 255, 255, 0.8)' }}>
              <span className="wish-emoji">🎈</span>
              <span style={{ color: currentTheme.text }}>Soar high with happiness!</span>
            </div>
            <div className="wish-item" style={{ background: 'rgba(255, 255, 255, 0.8)' }}>
              <span className="wish-emoji">🎁</span>
              <span style={{ color: currentTheme.text }}>Unwrap joy and surprises!</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BirthdayCard;
