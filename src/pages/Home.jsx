import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MoodJournal from '../components/MoodJournal';

const Home = () => {
  const [currentQuote, setCurrentQuote] = useState('');
  const [showQuote, setShowQuote] = useState(false);

  const quotes = [
    "Small steps are still progress.",
    "Breathe. You're doing fine.",
    "One calm moment is one victory.",
    "You are stronger than you think.",
    "This too shall pass.",
    "Be kind to yourself today."
  ];

  const handleInspireClick = () => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setCurrentQuote(randomQuote);
    setShowQuote(false);
    
    setTimeout(() => {
      setShowQuote(true);
    }, 10);
  };

  const moods = [
    {
      name: 'Happy',
      path: '/happy',
      icon: '😊',
      color: '#ffe066',
      className: 'mood-happy'
    },
    {
      name: 'Sad',
      path: '/sad',
      icon: '😢',
      color: '#a5d8ff',
      className: 'mood-sad'
    },
    {
      name: 'Angry',
      path: '/angry',
      icon: '😠',
      color: '#ffa8a8',
      className: 'mood-angry'
    },
    {
      name: 'Anxious',
      path: '/anxious',
      icon: '😰',
      color: '#d0bfff',
      className: 'mood-anxious'
    },
    {
      name: 'Stressed',
      path: '/stressed',
      icon: '😫',
      color: '#ffd8a8',
      className: 'mood-stressed'
    },
    {
      name: 'Lost',
      path: '/lost',
      icon: '❓',
      color: '#dee2e6',
      className: 'mood-lost'
    }
  ];

  return (
    <div className="home-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>Welcome to Moodify</h1>
            <p>Track your emotions. Explore how you feel. Get better.</p>
            <div className="hero-buttons">
              <a href="#moods" className="btn btn-primary">Explore Moods</a>
              <a href="#journal" className="btn btn-outline">My Journal</a>
            </div>
          </div>
          
          <div className="quote-generator">
            <button className="quote-btn" onClick={handleInspireClick}>
              Inspire Me ✨
            </button>
            <p className={`inspire-quote ${showQuote ? 'show' : ''}`}>
              {currentQuote}
            </p>
          </div>
        </div>
      </section>

      {/* Mood Selection Section */}
      <section id="moods" className="mood-section">
        <div className="container">
          <div className="section-header">
            <h2>How are you feeling today?</h2>
            <p>Click on your mood to begin</p>
          </div>

          <div className="mood-grid">
            {moods.map((mood) => (
              <Link
                key={mood.name}
                to={mood.path}
                className={`mood-card ${mood.className}`}
              >
                <i>{mood.icon}</i>
                <h3>{mood.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mood Journal Section */}
      <section id="journal" className="journal-section">
        <MoodJournal />
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2025 Moodify. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
