import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const MoodJournal = () => {
  const [mood, setMood] = useState('');
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState([]);

  // Load entries from localStorage on mount
  useEffect(() => {
    const savedEntries = localStorage.getItem('moodJournal');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  // Save entry
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!mood) {
      alert('Please select a mood');
      return;
    }

    const newEntry = {
      date: new Date().toISOString(),
      mood,
      note: note || ''
    };

    const updatedEntries = [...entries, newEntry];
    setEntries(updatedEntries);
    localStorage.setItem('moodJournal', JSON.stringify(updatedEntries));

    // Reset form
    setMood('');
    setNote('');
    alert('Mood entry saved!');
  };

  // Get mood color
  const getMoodColor = (moodType) => {
    const colors = {
      happy: '#ffe066',
      sad: '#a5d8ff',
      angry: '#ffa8a8',
      anxious: '#d0bfff',
      stressed: '#ffd8a8',
      lost: '#dee2e6'
    };
    return colors[moodType] || '#ccc';
  };

  // Prepare chart data
  const getChartData = () => {
    const last14Days = entries.slice(-14);
    const dates = [];
    const moodCounts = {};

    last14Days.forEach((entry) => {
      const date = new Date(entry.date).toLocaleDateString();
      if (!dates.includes(date)) {
        dates.push(date);
      }
      moodCounts[date] = moodCounts[date] || {};
      moodCounts[date][entry.mood] = (moodCounts[date][entry.mood] || 0) + 1;
    });

    const moods = ['happy', 'sad', 'angry', 'anxious', 'stressed', 'lost'];
    const datasets = moods.map((moodType) => {
      const data = dates.map((date) => moodCounts[date]?.[moodType] || 0);
      return {
        label: moodType.charAt(0).toUpperCase() + moodType.slice(1),
        data: data,
        backgroundColor: getMoodColor(moodType),
        borderColor: getMoodColor(moodType),
        borderWidth: 2,
        fill: false,
        tension: 0.3
      };
    });

    return {
      labels: dates,
      datasets: datasets
    };
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Mood Trends (Last 14 Days)',
        font: {
          size: 16,
          weight: 'bold'
        }
      },
      legend: {
        display: true,
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <div className="journal-container">
      <div className="section-header">
        <h2>My Mood Journal</h2>
        <p>Track your emotional journey over time</p>
      </div>

      <div className="journal-grid">
        {/* Journal Form */}
        <div className="journal-form">
          <h3>Log Today's Mood</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="mood">How are you feeling?</label>
              <select
                id="mood"
                className="form-select"
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                required
              >
                <option value="">Choose a mood...</option>
                <option value="happy">Happy</option>
                <option value="sad">Sad</option>
                <option value="angry">Angry</option>
                <option value="anxious">Anxious</option>
                <option value="stressed">Stressed</option>
                <option value="lost">Lost</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="note">Notes (optional)</label>
              <textarea
                id="note"
                className="form-textarea"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What's on your mind?"
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Save Entry
            </button>
          </form>
        </div>

        {/* Recent Entries & Chart */}
        <div className="journal-entries">
          <h3>Recent Entries & Progress</h3>
          
          <div className="entries-list">
            {entries.length === 0 ? (
              <p style={{ color: '#666', textAlign: 'center' }}>
                No entries yet. Start logging your moods!
              </p>
            ) : (
              entries.slice(-5).reverse().map((entry, index) => (
                <div key={index} className="journal-entry">
                  <div className="entry-header">
                    <div>
                      <div className="entry-mood">
                        {entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}
                      </div>
                      <div className="entry-date">
                        {new Date(entry.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                  {entry.note && (
                    <p className="entry-note">{entry.note}</p>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Chart */}
          {entries.length > 0 && (
            <div className="chart-container">
              <div style={{ height: '300px' }}>
                <Line data={getChartData()} options={chartOptions} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MoodJournal;
