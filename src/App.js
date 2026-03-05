import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import Home from './pages/Home';

function App() {
  return (
    <Router>
      <Routes>
        {/* Main Entry Point */}
        <Route path="/" element={<Home />} />
        
        {/* You can add more routes here later, like /our-story or /gallery */}
      </Routes>
    </Router>
  );
}

export default App;