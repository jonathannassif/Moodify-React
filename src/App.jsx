import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Angry from './pages/emotions/Angry';
import Anxious from './pages/emotions/Anxious';
import Happy from './pages/emotions/Happy';
import Lost from './pages/emotions/Lost';
import Sad from './pages/emotions/Sad';
import Stressed from './pages/emotions/Stressed';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/angry" element={<Angry />} />
        <Route path="/anxious" element={<Anxious />} />
        <Route path="/happy" element={<Happy />} />
        <Route path="/lost" element={<Lost />} />
        <Route path="/sad" element={<Sad />} />
        <Route path="/stressed" element={<Stressed />} />
      </Routes>
    </Router>
  );
}

export default App;
