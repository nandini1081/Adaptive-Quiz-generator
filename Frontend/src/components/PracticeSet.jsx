import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import axios from 'axios';
import { checkAndRefreshToken } from './Auth';

const PracticeSet = () => {
  const navigate = useNavigate();
  const [wrongQuestions, setWrongQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showSolution, setShowSolution] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [feedbackStatus, setFeedbackStatus] = useState('');
  const [practiceComplete, setPracticeComplete] = useState(false);

  useEffect(() => {
    fetchWrongQuestions();
  }, []);

  const fetchWrongQuestions = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        navigate('/auth');
        return;
      }

      const response = await axios.get('/api/get_wrong_questions', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      setWrongQuestions(response.data.wrongQuestions || []);
    } catch (error) {
      console.error('Error fetching wrong questions:', error);
      if (error.response?.status === 401) {
        navigate('/auth');
      }
    }
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;

    const currentQuestion = wrongQuestions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    // Update the correct attempts count
    const updatedQuestions = wrongQuestions.map((q, index) => 
      index === currentQuestionIndex && isCorrect
        ? { ...q, noOfTimesAttemptedCorrectly: q.noOfTimesAttemptedCorrectly + 1 }
        : q
    );

    setWrongQuestions(updatedQuestions);
    setShowSolution(true);
    setSelectedAnswer('');
  };

  const handleNextQuestion = async () => {
    if (currentQuestionIndex === wrongQuestions.length - 1) {
      // Filter out questions with 2 or more correct attempts
      const remainingQuestions = wrongQuestions.filter(q => q.noOfTimesAttemptedCorrectly < 2);

      try {
        const token = localStorage.getItem('token');
        await axios.post(
          '/api/update_wrong_questions',
          { wrongQuestions: remainingQuestions },
          {
            headers: { 
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          }
        );
        setPracticeComplete(true);
      } catch (error) {
        console.error('Error updating wrong questions:', error);
      }
      return;
    }

    setCurrentQuestionIndex(prev => prev + 1);
    setSelectedAnswer('');
    setShowSolution(false);
  };

  const handleFeedbackSubmit = async () => {
    if (!feedbackMessage.trim()) {
      setFeedbackStatus('Please enter a message');
      return;
    }
    
    try {
      setFeedbackStatus('Submitting...');
      
      const tokenValid = await checkAndRefreshToken();
      if (!tokenValid) {
        setFeedbackStatus('Your session has expired. Please log in again.');
        setTimeout(() => {
          navigate('/auth');
        }, 2000);
        return;
      }
      
      const token = localStorage.getItem('token');
      
      const response = await axios.post(
        '/api/submit_feedback',
        {
          question_id: wrongQuestions[currentQuestionIndex].id,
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
      
      setTimeout(() => {
        setFeedbackStatus('');
        setShowFeedbackModal(false);
      }, 2000);
      
    } catch (error) {
      console.error('Error submitting feedback:', error);
      const errorMessage = error.response?.data?.error || 'Failed to submit feedback. Please try again.';
      setFeedbackStatus(errorMessage);
      
      if (error.response?.status === 401) {
        setFeedbackStatus('Your session has expired. Please log in again.');
        setTimeout(() => {
          navigate('/auth');
        }, 2000);
      }
    }
  };

  const closeFeedbackModal = () => {
    setShowFeedbackModal(false);
    setFeedbackMessage('');
    setFeedbackStatus('');
  };

  if (practiceComplete) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Practice Complete!</h2>
          <p className="text-gray-600">You've completed your practice session.</p>
          <button
            onClick={() => navigate('/home')}
            className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  if (wrongQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4">Practice Set</h2>
          <p className="text-gray-600">No questions to practice. Great job!</p>
          <button
            onClick={() => navigate('/home')}
            className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
          >
            Return Home
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = wrongQuestions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-2xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
        <div className="mb-4 flex justify-between items-center">
          <span>Question {currentQuestionIndex + 1}/{wrongQuestions.length}</span>
          <span>ID: {currentQuestion.id}</span>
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
                className={`w-full p-3 text-left rounded ${
                  showSolution && option === currentQuestion.correctAnswer
                    ? 'bg-green-200 text-green-800'
                    : showSolution && option === selectedAnswer && selectedAnswer !== currentQuestion.correctAnswer
                    ? 'bg-red-200 text-red-800'
                    : selectedAnswer === option
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 hover:bg-gray-200'
                } cursor-pointer`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {showSolution && (
          <div className="mb-6 p-4 bg-gray-50 rounded-lg">
            <h3 className="text-lg font-semibold mb-2">Solution</h3>
            <p>{currentQuestion.solution || "No solution provided"}</p>
            {currentQuestion.imageInSolution && (
              <img
                src={currentQuestion.imageInSolution}
                alt="Solution illustration"
                className="mt-2 max-w-full h-auto rounded-lg"
              />
            )}
          </div>
        )}

        <div className="flex gap-2 mt-4">
          <button
            onClick={handleAnswerSubmit}
            disabled={!selectedAnswer}
            className={`w-1/2 p-3 rounded ${
              selectedAnswer
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Submit Answer
          </button>
          <button
            onClick={handleNextQuestion}
            className="w-1/2 p-3 bg-green-500 text-white rounded hover:bg-green-600"
          >
            {currentQuestionIndex === wrongQuestions.length - 1 ? 'Finish Practice' : 'Next Question'}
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
                  onClick={closeFeedbackModal}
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
    </div>
  );
};

export default PracticeSet;