import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './emotions.css';

const Anxious = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showGrounding, setShowGrounding] = useState(false);
  const [groundingInput, setGroundingInput] = useState('');

  const messages = [
    "Take a slow, gentle breath.",
    "Feel your body — shoulders down, jaw relaxed.",
    "You are safe in this moment.",
    "It's okay to let your thoughts float by.",
    "Now let's ground ourselves."
  ];

  const handleNext = () => {
    if (messageIndex < messages.length - 1) {
      setMessageIndex(messageIndex + 1);
    } else {
      setShowGrounding(true);
    }
  };

  const handleSaveGrounding = () => {
    if (groundingInput.trim()) {
      localStorage.setItem('anxiety_grounding', groundingInput);
      alert('Saved! You\'re grounded 🌸');
      setGroundingInput('');
    }
  };

  return (
    <div className="emotion-page anxious-page">
      <div className="emotion-container">
        <h1>Let's ease that anxious mind.</h1>
        
        <div className="breathing-circle anxious-circle"></div>
        
        <p className="emotion-message show">
          {messages[messageIndex]}
        </p>

        {!showGrounding ? (
          <button className="emotion-btn anxious-btn" onClick={handleNext}>
            Next
          </button>
        ) : (
          <div className="reflection-container">
            <p>Ground yourself: name one thing you can see 👁️</p>
            <input
              type="text"
              className="grounding-input"
              value={groundingInput}
              onChange={(e) => setGroundingInput(e.target.value)}
              placeholder="I see..."
            />
            <button className="emotion-btn anxious-btn" onClick={handleSaveGrounding}>
              Save
            </button>
          </div>
        )}

        <p className="quote">
          "Anxiety does not empty tomorrow of its sorrows, but only empties today of its strength." — Charles Spurgeon
        </p>

        <Link to="/" className="back-link">← Back</Link>
      </div>
    </div>
  );
};

export default Anxious;
