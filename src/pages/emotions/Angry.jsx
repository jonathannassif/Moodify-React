import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './emotions.css';

const Angry = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showReflection, setShowReflection] = useState(false);
  const [reflection, setReflection] = useState('');

  const messages = [
    "Breathe in... Breathe out...",
    "You're in control of how you respond.",
    "Let that heat melt into calm.",
    "You've done well — now, reflect if you wish."
  ];

  const handleNext = () => {
    if (messageIndex < messages.length - 1) {
      setMessageIndex(messageIndex + 1);
    } else {
      setShowReflection(true);
    }
  };

  const handleSaveReflection = () => {
    if (reflection.trim()) {
      localStorage.setItem('angry_reflection', reflection);
      alert('Your reflection is saved locally.');
      setReflection('');
    }
  };

  return (
    <div className="emotion-page angry-page">
      <div className="emotion-container">
        <h1>Let's calm down together.</h1>
        
        <div className="breathing-circle angry-circle"></div>
        
        <p className="emotion-message show">
          {messages[messageIndex]}
        </p>

        {!showReflection ? (
          <button className="emotion-btn angry-btn" onClick={handleNext}>
            Next
          </button>
        ) : (
          <div className="reflection-container">
            <textarea
              className="reflection-textarea"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="Write what made you angry (optional)"
            />
            <button className="emotion-btn angry-btn" onClick={handleSaveReflection}>
              Save Reflection
            </button>
          </div>
        )}

        <Link to="/" className="back-link">← Back</Link>
      </div>
    </div>
  );
};

export default Angry;
