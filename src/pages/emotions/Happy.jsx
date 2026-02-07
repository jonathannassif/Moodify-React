import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './emotions.css';

const Happy = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showGratitude, setShowGratitude] = useState(false);
  const [gratitudeInput, setGratitudeInput] = useState('');

  const messages = [
    "Take a moment to enjoy this warmth.",
    "Let it fill you — right here, right now.",
    "Smile — it's contagious!",
    "Your joy brightens the world.",
    "Now let's reflect with gratitude."
  ];

  useEffect(() => {
    // Create sparkles
    const interval = setInterval(() => {
      createSparkle();
    }, 400);

    return () => clearInterval(interval);
  }, []);

  const createSparkle = () => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.animationDuration = 3 + Math.random() * 2 + 's';
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 4000);
  };

  const handleNext = () => {
    if (messageIndex < messages.length - 1) {
      setMessageIndex(messageIndex + 1);
    } else {
      setShowGratitude(true);
    }
  };

  const handleSaveGratitude = () => {
    if (gratitudeInput.trim()) {
      localStorage.setItem('happy_gratitude', gratitudeInput);
      alert('Saved! Happiness shared 💛');
      setGratitudeInput('');
    }
  };

  return (
    <div className="emotion-page happy-page">
      <div className="emotion-container">
        <h1>What a wonderful feeling 🌞</h1>
        
        <div className="sun"></div>
        
        <p className="emotion-message show">
          {messages[messageIndex]}
        </p>

        {!showGratitude ? (
          <button className="emotion-btn happy-btn" onClick={handleNext}>
            Next
          </button>
        ) : (
          <div className="reflection-container">
            <p>Write one thing you're grateful for ✨</p>
            <input
              type="text"
              className="grounding-input"
              value={gratitudeInput}
              onChange={(e) => setGratitudeInput(e.target.value)}
              placeholder="I'm grateful for..."
            />
            <button className="emotion-btn happy-btn" onClick={handleSaveGratitude}>
              Save
            </button>
          </div>
        )}

        <p className="quote">
          "Happiness is when what you think, say, and do are in harmony." — Mahatma Gandhi
        </p>

        <Link to="/" className="back-link">← Back</Link>
      </div>
    </div>
  );
};

export default Happy;
