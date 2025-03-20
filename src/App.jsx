import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import UserProfile from './components/UserProfile';
import Auth from './components/Auth';
import AlgebraQuiz from './components/AlgebraQuiz';
import GeometryQuiz from './components/GeometryQuiz';
import CalculusQuiz from './components/CalculusQuiz';
import Contests from './components/Contests';
import Explore from './components/Explore';
import JeeMainsQuiz from './components/JeeMainsQuiz';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Auth />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<UserProfile />} />
        <Route path="/algebra" element={<AlgebraQuiz />} />
        <Route path="/geometry" element={<GeometryQuiz />} />
        <Route path="/calculus" element={<CalculusQuiz />} />
        <Route path="/contest" element={<Contests />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/jee-mains" element={<JeeMainsQuiz />} />
      </Routes>
    </Router>
  );
}

export default App; 