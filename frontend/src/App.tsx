import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import ToastProvider from './components/ToastProvider';
import Home from './pages/Home';
import Designs from './pages/Designs';
import RoomDetail from './pages/RoomDetail';
import Studio from './pages/Studio';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designs" element={<Designs />} />
          <Route path="/room/:id" element={<RoomDetail />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <ToastProvider />
      </div>
    </Router>
  );
}

export default App;