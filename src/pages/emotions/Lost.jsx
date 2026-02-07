import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './emotions.css';

const Lost = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [showReflection, setShowReflection] = useState(false);
  const [anchorInput, setAnchorInput] = useState('');

  const messages = [
    "That's okay. You're in a moment of searching, not a dead end.",
    "Sometimes getting lost means you're about to find something new.",
    "Pause. Breathe. Let uncertainty just be.",
    "Now, reflect on one thing that feels true to you."
  ];

  const handleNext = () => {
    if (messageIndex < messages.length - 1) {
      setMessageIndex(messageIndex + 1);
    } else {
      setShowReflection(true);
    }
  };

  const handleSaveAnchor = () => {
    if (anchorInput.trim()) {
      localStorage.setItem('lost_anchor', anchorInput);
      alert('Saved — you\'re finding your anchor 🧭');
      setAnchorInput('');
    }
  };

  return (
    <div className="emotion-page lost-page">
      <div className="mist"></div>
      <div className="emotion-container">
        <h1>Feeling a bit lost 🌫️</h1>
        
        <p className="emotion-message show">
          {messageIndex < messages.length ? messages[messageIndex] : "You're finding your way back."}
        </p>

        {!showReflection ? (
          <button className="emotion-btn lost-btn" onClick={handleNext}>
            Next
          </button>
        ) : (
          <div className="reflection-container">
            <p>
              Write one thing you still feel connected to — something that grounds you:
            </p>
            <textarea
              className="reflection-textarea"
              value={anchorInput}
              onChange={(e) => setAnchorInput(e.target.value)}
              placeholder="I still believe in..."
              rows="3"
            />
            <button className="emotion-btn lost-btn" onClick={handleSaveAnchor}>
              Save
            </button>
          </div>
        )}

        <p className="quote">
          "Not all those who wander are lost." — J.R.R. Tolkien
        </p>

        <Link to="/" className="back-link">← Back</Link>
      </div>
    </div>
  );
};

export default Lost;
