import React, { useEffect, useState, useCallback } from 'react';
import Navbar from './Navbar';
import axios from 'axios';

// Create Axios instance with backend URL
const api = axios.create({
  baseURL: 'http://localhost:5000', // Backend port
});

const Contests = () => {
  const [contestInfo, setContestInfo] = useState(null);
  const [timeLeft, setTimeLeft] = useState(null);
  const [activeContest, setActiveContest] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [leaderboard, setLeaderboard] = useState([]);
  const [contestId, setContestId] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [username, setUsername] = useState(null);
  const [isLoadingUsername, setIsLoadingUsername] = useState(true);
  const [hasAttempted, setHasAttempted] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [noContestScheduled, setNoContestScheduled] = useState(false);

  // Fetch username from /api/profile with retry
  useEffect(() => {
    const fetchUsername = async (retries = 3, delay = 1000) => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.warn('No JWT token found, using fallback username');
        setUsername('testuser');
        setIsLoadingUsername(false);
        return;
      }
      try {
        const res = await api.get('/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsername(res.data.username);
        console.log('Username fetched:', res.data.username);
        setIsLoadingUsername(false);
      } catch (error) {
        console.error('Error fetching username:', error.response?.data || error.message);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          setErrorMessage('Session expired. Please log in again.');
          setUsername('testuser');
          setIsLoadingUsername(false);
        } else if (retries > 0) {
          console.log(`Retrying username fetch (${retries} retries left)...`);
          setTimeout(() => fetchUsername(retries - 1, delay * 2), delay);
        } else {
          setErrorMessage('Failed to fetch username. Using fallback.');
          setUsername('testuser');
          setIsLoadingUsername(false);
        }
      }
    };
    fetchUsername();
  }, []);

  const fetchLeaderboard = useCallback(async () => {
    if (!contestId) {
      console.log('No contestId, skipping leaderboard fetch');
      return;
    }
    try {
      const res = await api.get(`/api/leaderboard?contest_id=${contestId}`);
      setLeaderboard(res.data.leaderboard);
      console.log('Leaderboard fetched:', res.data.leaderboard);
    } catch (error) {
      console.error('Error fetching leaderboard:', error.response?.data || error.message);
    }
  }, [contestId]);

  const checkUserParticipation = useCallback(async () => {
    if (!contestId || !username) return;
    
    try {
      const res = await api.get(`/api/user_answers?contest_id=${contestId}&username=${username}`);
      if (res.data.answered_questions && res.data.answered_questions.length > 0) {
        setHasAttempted(true);
        setAnsweredQuestions(res.data.answered_questions);
        if (res.data.score !== undefined) {
          setScore(res.data.score);
        }
        if (res.data.answered_questions.length === questions.length) {
          setQuizFinished(true);
        }
      }
    } catch (error) {
      console.error('Error checking participation:', error.response?.data || error.message);
    }
  }, [contestId, username, questions.length]);

  const fetchContestInfo = useCallback(async () => {
    try {
      const res = await api.get('/api/current_contest');
      setContestInfo(res.data);
      if (res.data.active) {
        setActiveContest(true);
        setQuestions(res.data.active_contest.questions);
        setContestId(res.data.active_contest._id || null);
        setNoContestScheduled(false);
        console.log('Contest info fetched:', res.data.active_contest);
        console.log('Questions:', res.data.active_contest.questions);
      } else {
        setActiveContest(false);
        setQuizFinished(false);
        setQuestions([]);
        setContestId(null);
        console.log('Full contest info:', res.data);
        if (res.data.next_contest_start) {
          console.log('Next contest start:', res.data.next_contest_start);
          updateTimeLeft(res.data.next_contest_start);
        } else {
          setNoContestScheduled(true);
          setTimeLeft(null);
        }
      }
    } catch (error) {
      console.error('Error fetching contest info:', error.response?.data || error.message);
    }
  }, []);

  useEffect(() => {
    fetchContestInfo();
    const contestInterval = setInterval(() => {
      fetchContestInfo();
    }, 60000);
    return () => clearInterval(contestInterval);
  }, [fetchContestInfo]);

  useEffect(() => {
    if (activeContest && contestId) {
      checkUserParticipation();
      fetchLeaderboard();
      const leaderboardInterval = setInterval(fetchLeaderboard, 10000);
      return () => clearInterval(leaderboardInterval);
    }
  }, [activeContest, contestId, username, checkUserParticipation, fetchLeaderboard]);

  useEffect(() => {
    if (contestInfo && !activeContest && !noContestScheduled) {
      const interval = setInterval(() => {
        updateTimeLeft();
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [contestInfo, activeContest, noContestScheduled]);

  // Handle setting the next unanswered question
  useEffect(() => {
    if (hasAttempted && !quizFinished && questions.length > 0) {
      let nextQuestionIndex = 0;
      for (let i = 0; i < questions.length; i++) {
        const questionId = questions[i].id || questions[i].question_text;
        if (!answeredQuestions.includes(questionId)) {
          nextQuestionIndex = i;
          break;
        }
      }
      setCurrentQuestionIndex(nextQuestionIndex);
    }
  }, [hasAttempted, quizFinished, questions, answeredQuestions]);

  const updateTimeLeft = (nextStart) => {
    const target = nextStart ? new Date(nextStart) : new Date(contestInfo?.next_contest_start);
    const now = new Date();
    const diff = target - now;
    
    if (diff <= 0) {
      setTimeLeft(null);
      fetchContestInfo();
      return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    
    if (isNaN(days)) {
      setNoContestScheduled(true);
      setTimeLeft(null);
    } else {
      setNoContestScheduled(false);
      setTimeLeft({ days, hours, minutes, seconds });
    }
  };

  const handleOptionSelect = (option) => {
    const optionValue = option.split(': ')[0];
    setSelectedOption(optionValue);
    setErrorMessage(null);
  };

  const handleSubmitAnswer = async () => {
    if (selectedOption === null) {
      setErrorMessage('Please select an option');
      return;
    }
    if (!contestId || !questions.length || !username) {
      setErrorMessage('No active contest, questions, or username available');
      return;
    }
    
    setHasAttempted(true);
    
    const question = questions[currentQuestionIndex];
    const payload = {
      username: username,
      question_id: question.id || question.question_text,
      selected_option: selectedOption,
      contest_id: contestId,
    };
    console.log('Submitting answer:', payload);
    try {
      const res = await api.post('/api/submit_answer', payload);
      console.log('Submission result:', res.data);
      if (res.data.correct) {
        console.log('Correct answer submitted successfully');
        setScore(prevScore => prevScore + res.data.score_increment);
      }
      
      setAnsweredQuestions(prev => [...prev, question.id || question.question_text]);
      
      setSelectedOption(null);
      setErrorMessage(null);
      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(prevIndex => prevIndex + 1);
      } else {
        setQuizFinished(true);
      }
      await fetchLeaderboard();
    } catch (error) {
      const errorMsg = error.response?.data?.error || error.message;
      console.error('Error submitting answer:', errorMsg);
      setErrorMessage(`Failed to submit answer: ${errorMsg}`);
    }
  };

  if (isLoadingUsername || !contestInfo) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <p>Loading contest information...</p>
        </div>
      </div>
    );
  }

  if (!activeContest) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg p-6 text-center">
            <h2 className="text-2xl font-bold mb-6">
              {noContestScheduled ? 'Contest Schedule' : 'Next Contest Starts In'}
            </h2>
            {noContestScheduled ? (
              <div className="text-xl">
                No contest scheduled yet. Check back later!
              </div>
            ) : timeLeft ? (
              <div className="text-xl">
                {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
              </div>
            ) : (
              <div>Loading countdown...</div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (hasAttempted && quizFinished) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Quiz Completed</h2>
            <p className="text-lg font-semibold mb-4">Your score: {score}</p>
            <div className="mb-6">
              <p>Thank you for participating in this contest!</p>
              <p>The leaderboard is updated in real-time below.</p>
            </div>
            <h3 className="text-xl font-bold mt-6 mb-4">Live Leaderboard</h3>
            <ol className="list-decimal list-inside space-y-1">
              {leaderboard.length > 0 ? (
                leaderboard.map((user, idx) => (
                  <li key={idx} className={user.username === username ? "font-bold" : ""}>
                    {user.username}: {user.score} points 
                    {user.username === username && " (You)"}
                  </li>
                ))
              ) : (
                <p>No participants yet</p>
              )}
            </ol>
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row md:space-x-6">
        <div className="bg-white shadow rounded-lg p-6 flex-1 mb-6 md:mb-0">
          <h2 className="text-2xl font-bold mb-6">Live Contest</h2>
          {errorMessage && (
            <div className="text-red-500 mb-4">{errorMessage}</div>
          )}
          <div className="mb-4">
            <p className="font-semibold">Question {currentQuestionIndex + 1} of {questions.length}</p>
            <p className="mt-2">{currentQuestion?.question_text}</p>
          </div>
          <div className="space-y-2">
            {currentQuestion?.options.map((option, idx) => (
              <button
                key={idx}
                className={`w-full text-left px-4 py-2 border rounded ${
                  selectedOption === option.split(': ')[0] ? 'bg-blue-500 text-white' : 'bg-white'
                }`}
                onClick={() => handleOptionSelect(option)}
              >
                {option}
              </button>
            ))}
          </div>
          <button
            className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
            onClick={handleSubmitAnswer}
            disabled={selectedOption === null}
          >
            Submit Answer
          </button>
          <p className="mt-4">Your Score: {score}</p>
          <div className="mt-4">
            <p className="text-sm">Progress: {answeredQuestions.length}/{questions.length} questions answered</p>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-1">
              <div 
                className="bg-blue-600 h-2.5 rounded-full" 
                style={{ width: `${(answeredQuestions.length / questions.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
        <div className="bg-white shadow rounded-lg p-6 w-full md:w-80">
          <h2 className="text-xl font-bold mb-4">Live Leaderboard</h2>
          {leaderboard.length > 0 ? (
            <ol className="list-decimal list-inside space-y-1">
              {leaderboard.map((user, idx) => (
                <li key={idx} className={user.username === username ? "font-bold" : ""}>
                  {user.username}: {user.score} points
                  {user.username === username && " (You)"}
                </li>
              ))}
            </ol>
          ) : (
            <p>No participants yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contests;