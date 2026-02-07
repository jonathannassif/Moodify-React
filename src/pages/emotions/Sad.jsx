import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './emotions.css';

const Sad = () => {
  useEffect(() => {
    // Create raindrops
    for (let i = 0; i < 25; i++) {
      const drop = document.createElement('div');
      drop.className = 'raindrop';
      drop.style.left = Math.random() * 100 + 'vw';
      drop.style.animationDuration = 1.5 + Math.random() + 's';
      drop.style.animationDelay = Math.random() * 2 + 's';
      document.body.appendChild(drop);
    }

    return () => {
      // Cleanup raindrops
      document.querySelectorAll('.raindrop').forEach(drop => drop.remove());
    };
  }, []);

  const [showQuote, setShowQuote] = React.useState(false);

  return (
    <div className="emotion-page sad-page">
      <div className="emotion-container sad-container">
        <h1>It's okay to feel sad 🌧️</h1>
        
        <div className="education">
          Sadness is your heart's way of showing that something mattered. Be gentle with yourself. 
          Even clouds make room for sunlight later.
        </div>

        <button 
          className="emotion-btn sad-btn" 
          onClick={() => setShowQuote(true)}
          style={{ display: showQuote ? 'none' : 'block' }}
        >
          Comfort Yourself
        </button>

        {showQuote && (
          <p className="comfort-quote">
            "This feeling is temporary — peace will find you again."
          </p>
        )}

        <div className="tip">
          💙 Take a deep breath. Feel your chest rise and fall.
        </div>
        <div className="tip">
          💧 Let yourself cry — release brings relief.
        </div>
        <div className="tip">
          ☕ Make something warm to drink and slow down.
        </div>

        <blockquote>
          "Tears come from the heart and not from the brain." — Leonardo da Vinci
        </blockquote>

        <Link to="/" className="back-link">← Back</Link>
      </div>
    </div>
  );
};

export default Sad;
