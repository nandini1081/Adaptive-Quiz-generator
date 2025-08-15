import React,{ useState } from 'react';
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
import SurpriseTest from './components/SurpriseTest';
import StudyMaterial from './components/StudyMaterial';
import axios from 'axios';
import DiscussionForum from './components/DiscussionForums';
import PracticeSet from './components/PracticeSet';

// Configure axios for production
const apiUrl = import.meta.env.VITE_API_URL || '';
if (apiUrl) {
  axios.defaults.baseURL = apiUrl;
}

function App() {
  const [testMessage, setTestMessage] = useState('');
  const handleTest = async () => {
    try {
      const response = await axios.get('/test');
      console.log('Test response:', response.data);
      setTestMessage(response.data.message); // Display backend message
    } catch (error) {
      console.error('Test error:', error.message);
      setTestMessage('Failed to fetch test data');
    }
  };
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
        <Route path="/surprise-quiz" element={<SurpriseTest/>}/>
        <Route path='/study-material' element={<StudyMaterial/>}/>
        <Route path='/discussion-forum' element={<DiscussionForum/>}/>
        <Route path='/practice-sets' element={<PracticeSet/>}/>
      </Routes>
    </Router>
  );
}

export default App; 