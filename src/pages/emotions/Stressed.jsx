import React from 'react';
import { Link } from 'react-router-dom';
import './emotions.css';

const Stressed = () => {
  const [showQuote, setShowQuote] = React.useState(false);

  return (
    <div className="emotion-page stressed-page">
      <div className="wave wave-1"></div>
      <div className="wave wave-2"></div>
      
      <div className="emotion-container stressed-container">
        <h1>Feeling stressed? Let's pause together 🌿</h1>
        
        <div className="education">
          Stress is a signal — your body asking for a moment of care. 
          It's okay to stop, breathe, and reset.
        </div>

        <button 
          className="emotion-btn stressed-btn" 
          onClick={() => setShowQuote(true)}
          style={{ display: showQuote ? 'none' : 'block' }}
        >
          Relax Now
        </button>

        {showQuote && (
          <p className="comfort-quote">
            "Inhale calm. Exhale tension."
          </p>
        )}

        <div className="tip">
          🌬️ Take 3 slow, deep breaths.
        </div>
        <div className="tip">
          ☕ Step away from screens for a moment.
        </div>
        <div className="tip">
          🚶‍♀️ Move gently — stretch your shoulders.
        </div>

        <blockquote>
          "The greatest weapon against stress is our ability to choose one thought over another." — William James
        </blockquote>

        <Link to="/" className="back-link">← Back</Link>
      </div>
    </div>
  );
};

export default Stressed;
