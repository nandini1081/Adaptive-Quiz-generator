import React, { useState, useEffect } from 'react';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRandomQuestionInRange } from '../data/algebraDB';
import algebraQuestions from '../data/algebraDB';
import Navbar from './Navbar';
import axios from 'axios';
import { checkAndRefreshToken } from './Auth';

const TIME_LIMIT = 25 * 60; // 25 minutes in seconds

// +++ Add timer formatting helper function +++
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};


var Stotal = 0;
var Ptotal = 0;
const AlgebraQuiz = () => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [remainingTime, setRemainingTime] = useState(TIME_LIMIT);
  const [questionTime, setQuestionTime] = useState(0);
  const intervalRef = useRef();
  const questionIntervalRef = useRef();
  const [userStats, setUserStats] = useState({
    correctCount: 0,
    totalRating: 0,
    answeredQuestions: new Set(),
  });
  const [quizComplete, setQuizComplete] = useState(false);
  const [attemptedQuestions, setAttemptedQuestions] = useState([]);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackStatus, setFeedbackStatus] = useState('');

  const initialRating = 100;
  const firstQuestionRating = Math.min(1000, initialRating + 50);


  // Add keypress handler for Enter key
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'Enter' && selectedAnswer) {
        handleAnswerSubmit();
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [selectedAnswer, quizComplete]);

  // 25-minute countdown timer
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setRemainingTime(prev => {
        if (prev <= 1) {
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, []);

  // Question timer
  useEffect(() => {
    if (!quizComplete) {
      questionIntervalRef.current = setInterval(() => {
        setQuestionTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(questionIntervalRef.current);
  }, [quizComplete, questionNumber]);

  // Get first question
  useEffect(() => {
    Stotal = 0;
    Ptotal = 0;
    if (questionNumber === 1) {
      const question = getRandomQuestionInRange(
        firstQuestionRating - 10,
        firstQuestionRating + 10,
        Array.from(userStats.answeredQuestions)
      );
      setCurrentQuestion(question);
      setUserStats(prev => ({
        ...prev,
        answeredQuestions: new Set([...prev.answeredQuestions, question.id])
      }));
    }
  }, []);

  const handleAutoSubmit = () => {
    // Mark all unanswered questions as skipped
    while (questionNumber <= 10) {
      setAttemptedQuestions(prev => [...prev, {
        question: currentQuestion,
        userAnswer: null,
        isCorrect: false,
        skipped: true
      }]);
      setQuestionNumber(prev => prev + 1);
    }
    
    clearInterval(intervalRef.current);
    clearInterval(questionIntervalRef.current); // Clear question timer
    setQuizComplete(true);
  };

  const handleSkipQuestion = () => {
    // Store skipped question data
    setAttemptedQuestions(prev => [...prev, {
      question: currentQuestion,
      userAnswer: "Skipped",
      isCorrect: false
    }]);

    // If this is the 10th question, complete the quiz
    if (questionNumber === 10) {
      let prob = 1 / (1 + (Math.pow(10, (currentQuestion.rating - initialRating) / 400)));
      Ptotal = Ptotal + prob;
      let newRating = initialRating + 30 * (Stotal - Ptotal);
      
      // Update user stats in MongoDB
      updateUserStats(newRating);
      
      clearInterval(intervalRef.current);
      clearInterval(questionIntervalRef.current);
      setQuizComplete(true);
      return;
    }

    // For questions 1-9, continue with existing logic
    let prob = 1 / (1 + (Math.pow(10, (currentQuestion.rating - initialRating) / 400)));
    Ptotal = Ptotal + prob;
    
    // Get a slightly easier question when skipping
    const minRating = currentQuestion.rating - 30 * prob - 20;
    const maxRating = currentQuestion.rating - 30 * prob;
    
    const nextQuestion = getRandomQuestionInRange(
      minRating,
      maxRating,
      Array.from(userStats.answeredQuestions)
    );

    if (nextQuestion) {
      setUserStats(prev => ({
        ...prev,
        answeredQuestions: new Set([...prev.answeredQuestions, nextQuestion.id])
      }));
      setCurrentQuestion(nextQuestion);
    } else {
      // If no question in range, get next available unanswered question
      const remainingQuestions = algebraQuestions.filter(
        q => !userStats.answeredQuestions.has(q.id)
      );

      if (remainingQuestions.length > 0) {
        const sortedQuestions = remainingQuestions.sort((a, b) => a.rating - b.rating);
        const lowerQuestions = sortedQuestions.filter(q => q.rating < currentQuestion.rating);
        const nextQuestion = lowerQuestions.length > 0
          ? lowerQuestions[lowerQuestions.length - 1]
          : sortedQuestions[0];

        setUserStats(prev => ({
          ...prev,
          answeredQuestions: new Set([...prev.answeredQuestions, nextQuestion.id])
        }));
        setCurrentQuestion(nextQuestion);
      }
    }

    // Reset for next question
    setSelectedAnswer('');
    setQuestionNumber(prev => prev + 1);
    setQuestionTime(0);
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;

    // Store attempted question data
    setAttemptedQuestions(prev => [...prev, {
      question: currentQuestion,
      userAnswer: selectedAnswer,
      isCorrect: selectedAnswer === currentQuestion.options[currentQuestion.correctAnswer.charCodeAt(0) - 'A'.charCodeAt(0)]
    }]);
    console.log("correctAnswer:" + currentQuestion.options[currentQuestion.correctAnswer.charCodeAt(0) - 'A'.charCodeAt(0)])

    // Immediately proceed to next question logic
    const isCorrect = selectedAnswer === currentQuestion.options[currentQuestion.correctAnswer.charCodeAt(0) - 'A'.charCodeAt(0)];
    const currentQuestionRating = currentQuestion.rating;

    // Update stats for correct answers
    if (isCorrect) {
      setUserStats(prev => ({
        ...prev,
        correctCount: prev.correctCount + 1,
        totalRating: prev.totalRating + currentQuestionRating,
      }));
    }

    if (questionNumber === 10) {
      let prob = 1 / (1 + (Math.pow(10, (currentQuestionRating - initialRating) / 400)));
      console.log(prob);
      if (isCorrect) Stotal += 1;
      console.log(Stotal);
      Ptotal = Ptotal + prob;
      let newRating = initialRating + 30 * (Stotal - Ptotal);
      console.log(Stotal);
      console.log(Ptotal);
      console.log("New Rating: " + newRating);
      
      // Update user stats in MongoDB
      updateUserStats(newRating);
      
      clearInterval(intervalRef.current);
      clearInterval(questionIntervalRef.current); // Clear question timer
      setQuizComplete(true);
      return;
    }

    // Modified next question selection logic
    let minRating, maxRating;
    let prob = 1 / (1 + (Math.pow(10, (currentQuestionRating - initialRating) / 400)));
    Ptotal = Ptotal + prob;
    console.log("prob: " + prob);
    // const nextQuestionRating = currentQuestion + 30*(isCorrect-prob);
    if (isCorrect) {
      Stotal = Stotal + 1;
      minRating = currentQuestionRating - 30 * prob + 20;
      maxRating = currentQuestionRating - 30 * prob + 40;
      console.log("currentQuestionRating: " + currentQuestionRating);
      console.log(minRating);
      console.log(maxRating);
      // console.log(30*prob);
      // minRating = currentQuestionRating;
      // maxRating = currentQuestionRating + 100;
    } else {
      minRating = currentQuestionRating - 30 * prob - 10;
      maxRating = currentQuestionRating - 30 * prob + 10;
      console.log(currentQuestionRating);
      console.log(minRating);
      console.log(maxRating);
      // console.log(30*prob);

      // minRating = Math.max(currentQuestionRating - 60, 0);
      // maxRating = currentQuestionRating;
    }

    const nextQuestion = getRandomQuestionInRange(
      minRating,
      maxRating,
      Array.from(userStats.answeredQuestions)
    );

    if (nextQuestion) {
      setUserStats(prev => ({
        ...prev,
        answeredQuestions: new Set([...prev.answeredQuestions, nextQuestion.id])
      }));
      setCurrentQuestion(nextQuestion);
    } else {
      // If no question in range, get next available unanswered question
      const remainingQuestions = algebraQuestions.filter(
        q => !userStats.answeredQuestions.has(q.id)
      );

      if (remainingQuestions.length > 0) {
        const sortedQuestions = remainingQuestions.sort((a, b) => a.rating - b.rating);
        let nextQuestion;

        if (isCorrect) {
          nextQuestion = sortedQuestions.find(q => q.rating > currentQuestionRating) || sortedQuestions[0];
        } else {
          const lowerQuestions = sortedQuestions.filter(q => q.rating < currentQuestionRating);
          nextQuestion = lowerQuestions.length > 0
            ? lowerQuestions[lowerQuestions.length - 1]
            : sortedQuestions[0];
        }

        // Add selected question to answered questions
        setUserStats(prev => ({
          ...prev,
          answeredQuestions: new Set([...prev.answeredQuestions, nextQuestion.id])
        }));
        setCurrentQuestion(nextQuestion);
      }
    }

    setQuestionNumber(prev => prev + 1);
    setSelectedAnswer('');
    setQuestionTime(0);
  };

  const handleFeedbackSubmit = async () => {
    if (!feedbackMessage.trim()) {
      setFeedbackStatus('Please enter a message');
      return;
    }
    
    try {
      setFeedbackStatus('Submitting...');
      
      // Check and refresh token if needed
      const tokenValid = await checkAndRefreshToken();
      if (!tokenValid) {
        setFeedbackStatus('Your session has expired. Please log in again.');
        setTimeout(() => {
          navigate('/auth');
        }, 2000);
        return;
      }
      
      const token = localStorage.getItem('token');
      
      if (!token) {
        setFeedbackStatus('You must be logged in to submit feedback');
        return;
      }
      
      const response = await axios.post(
        '/api/submit_feedback',
        {
          question_id: currentQuestion.id,
          message: feedbackMessage
        },
        {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      setFeedbackStatus('Feedback submitted successfully!');
      setFeedbackMessage('');
      
      // Close the modal after 2 seconds
      setTimeout(() => {
        setShowFeedbackModal(false);
        setFeedbackStatus('');
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting feedback:', error);
      const errorMessage = error.response?.data?.error || 'Failed to submit feedback. Please try again.';
      setFeedbackStatus(errorMessage);
      
      // If token is invalid, redirect to login
      if (error.response?.status === 401) {
        setFeedbackStatus('Your session has expired. Please log in again.');
        setTimeout(() => {
          navigate('/auth');
        }, 2000);
      }
    }
  };

  // Add this function to test authentication
  const testAuthentication = async () => {
    try {
      const token = localStorage.getItem('token');
      
      if (!token) {
        console.error('No token found in localStorage');
        return;
      }
      
      console.log('Token from localStorage:', token);
      
      const response = await axios.get('/api/test_auth', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      console.log('Authentication test successful:', response.data);
      
    } catch (error) {
      console.error('Authentication test failed:', error);
      console.log('Error response:', error.response?.data);
    }
  };

  // Call this function when the component mounts
  useEffect(() => {
    testAuthentication();
  }, []);

  // Add this function to update user ratings and stats in MongoDB
  const updateUserStats = async (newRating) => {
    try {
      // Ensure rating is between 10 and 999
      const constrainedRating = Math.max(10, Math.min(999, Math.round(newRating)));
      
      // Get token first
      const token = localStorage.getItem('token');
      if (!token) {
        return false;
      }
      
      // Send the update to the backend
      const response = await axios.post(
        '/api/update_user_stats',
        {
          subject: 'algebra',
          newRating: constrainedRating,
          questionsAttempted: attemptedQuestions.length,
          questionsSolved: userStats.correctCount
        },
        {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      );
      
      return true;
    } catch (error) {
      // Check if token expired
      if (error.response?.status === 401) {
        try {
          // Try to refresh token
          const token = localStorage.getItem('token');
          const refreshResponse = await axios.post('/refresh', {}, {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          
          if (refreshResponse.data.access_token) {
            // Save new token
            localStorage.setItem('token', refreshResponse.data.access_token);
            
            // Retry the update with new token
            const newToken = refreshResponse.data.access_token;
            
            // Ensure rating is between 10 and 999
            const constrainedRating = Math.max(10, Math.min(999, Math.round(newRating)));
            
            const retryResponse = await axios.post(
              '/api/update_user_stats',
              {
                subject: 'algebra',
                newRating: constrainedRating,
                questionsAttempted: attemptedQuestions.length,
                questionsSolved: userStats.correctCount
              },
              {
                headers: { 
                  'Authorization': `Bearer ${newToken}`,
                  'Content-Type': 'application/json'
                }
              }
            );
            
            return true;
          }
        } catch (refreshError) {
          // Silent fail
        }
      }
      
      return false;
    }
  };

  if (quizComplete) {
    const correctQuestions = attemptedQuestions.filter(q => q.isCorrect);
    const wrongQuestions = attemptedQuestions.filter(q => !q.isCorrect);

    const averageCorrectRating = correctQuestions.length > 0
      ? Math.floor(correctQuestions.reduce((sum, q) => sum + parseInt(q.question.rating), 0) / correctQuestions.length)
      : 0;

    const averageWrongRating = wrongQuestions.length > 0
      ? Math.floor(wrongQuestions.reduce((sum, q) => sum + parseInt(q.question.rating), 0) / wrongQuestions.length)
      : 0;

    const timeTaken = TIME_LIMIT - remainingTime;

    return (
      <div className="min-h-screen bg-gray-100 pb-12">
        <Navbar />
        <div className="max-w-5xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>

            <div className="grid grid-cols-2 gap-4 max-w-3xl mx-auto">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-blue-800">
                  Correct Answers
                </p>
                <p className="text-xl font-bold text-blue-600">
                  {userStats.correctCount} / 10
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-purple-800">
                  Total Time
                </p>
                <p className="text-xl font-bold text-purple-600">
                  {formatTime(timeTaken)}
                </p>
              </div>
            </div>
          </div>

          {/* Question Review Section */}
          <div className="mt-8">
            <h3 className="text-xl font-semibold mb-6 text-center">Question Review</h3>
            <div className="space-y-6">
              {attemptedQuestions.map((attempt, index) => (
                <div key={index} className="space-y-2">
                  {/* Question and Answer Block */}
                  <div
                    className={`p-4 rounded-lg border ${
                      attempt.skipped
                        ? 'bg-gray-100 border-gray-300'
                        : attempt.isCorrect
                          ? 'bg-green-100 border-green-300'
                          : 'bg-red-100 border-red-300'
                    }`}
                  >
                    <div className="flex-1">
                      <p className="text-base mb-4">{attempt.question.question}</p>
                      {attempt.question.imageInQuestion && (
                        <img
                          src={attempt.question.imageInQuestion}
                          alt="Question illustration"
                          className="mb-4 max-w-full h-auto rounded-lg"
                        />
                      )}
                      <div className="space-y-2">
                        {attempt.question.options.map((option) => (
                          <div
                            key={option}
                            className={`p-3 rounded ${option === attempt.question.options[attempt.question.correctAnswer.charCodeAt(0) - 'A'.charCodeAt(0)]
                              ? 'bg-green-200 text-green-800'
                              : option === attempt.userAnswer && !attempt.isCorrect
                                ? 'bg-red-200 text-red-800'
                                : 'bg-gray-100'
                              }`}
                          >
                            {option}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Solution Block */}
                  <details className="bg-white rounded-lg border border-gray-200">
                    <summary className="cursor-pointer p-4 text-blue-500 hover:text-blue-600 font-medium">
                      Show Solution
                    </summary>
                    <div className="p-4 border-t border-gray-200">
                      <p>{attempt.question.solution || "No solution provided"}</p>
                      {attempt.question.imageInSolution && (
                        <img
                          src={attempt.question.imageInSolution}
                          alt="Solution illustration"
                          className="mt-2 max-w-full h-auto rounded-lg"
                        />
                      )}
                    </div>
                  </details>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/home')}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors text-base font-medium"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
        <div className="mb-4 flex justify-between items-center">
          <span>Question {questionNumber}/10</span>
          <div className="flex items-center gap-4">
            <span className="bg-red-100 px-3 py-1 rounded-full text-sm font-medium text-red-800">
              ⏳ Time Left: {formatTime(remainingTime)}
            </span>
            <span className="bg-green-100 px-3 py-1 rounded-full text-sm font-medium text-green-800">
              Current: {formatTime(questionTime)}
            </span>
            <span>ID: {currentQuestion.id}</span>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold mb-4">{currentQuestion.question}</h2>
          {currentQuestion.imageInQuestion && (
            <img
              src={currentQuestion.imageInQuestion}
              alt="Question illustration"
              className="mb-4 max-w-full h-auto rounded-lg"
            />
          )}
          <div className="space-y-2">
            {currentQuestion.options.map((option) => (
              <button
                key={option}
                onClick={() => selectedAnswer !== option && setSelectedAnswer(option)}
                className={`w-full p-3 text-left rounded ${selectedAnswer === option
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
                  } cursor-pointer`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <button
            onClick={handleSkipQuestion}
            className="w-1/2 p-3 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Skip Question
          </button>
          <button
            onClick={handleAnswerSubmit}
            disabled={!selectedAnswer}
            className={`w-1/2 p-3 rounded ${selectedAnswer
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-300 cursor-not-allowed'
              }`}
          >
            Submit Answer
          </button>
        </div>
        <div className="mt-4 text-center">
          <button
            onClick={() => setShowFeedbackModal(true)}
            className="text-blue-500 hover:text-blue-700 underline"
          >
            Report an issue with this question
          </button>
        </div>
      </div>
      {showFeedbackModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-md w-full">
            <h3 className="text-xl font-semibold mb-4">Submit Feedback</h3>
            <p className="mb-2 text-gray-600">Question ID: {currentQuestion.id}</p>
            <textarea
              value={feedbackMessage}
              onChange={(e) => setFeedbackMessage(e.target.value)}
              placeholder="Describe the issue with this question..."
              className="w-full p-2 border rounded-lg mb-4 h-32"
            ></textarea>
            {feedbackStatus && (
              <p className={`mb-4 ${feedbackStatus.includes('success') ? 'text-green-600' : 'text-red-600'}`}>
                {feedbackStatus}
              </p>
            )}
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowFeedbackModal(false);
                  setFeedbackMessage('');
                  setFeedbackStatus('');
                }}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleFeedbackSubmit}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default AlgebraQuiz; 