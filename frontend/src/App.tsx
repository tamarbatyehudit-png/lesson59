import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Meetings from './pages/Meetings';
import AddMeeting from './pages/AddMeeting';
import UpdateMeeting from './pages/UpdateMeeting';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/meetings" element={<Meetings />} />
          <Route path="/add" element={<AddMeeting />} />
          <Route path="/update/:id" element={<UpdateMeeting />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;