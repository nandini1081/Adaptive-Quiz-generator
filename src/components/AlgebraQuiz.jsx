import React, { useState, useEffect } from 'react';
import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getRandomQuestionInRange } from '../data/algebraDB';
import Navbar from './Navbar';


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
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const intervalRef = useRef();
  const [questionTime, setQuestionTime] = useState(0);
  const questionIntervalRef = useRef();
  const [userStats, setUserStats] = useState({
    correctCount: 0,
    totalRating: 0,
    answeredQuestions: new Set(),
  });
  const [quizComplete, setQuizComplete] = useState(false);
  const [attemptedQuestions, setAttemptedQuestions] = useState([]);
  const [newRating, setNewRating] = useState(0);
  const [isUpdatingRating, setIsUpdatingRating] = useState(false);
  const [updateError, setUpdateError] = useState(null);

  const initialRating = 100;
  const firstQuestionRating = Math.min(1000, initialRating + 50);

  // Add this useEffect hook right after the component's initial state declarations
  useEffect(() => {
    if (!quizComplete) {
      intervalRef.current = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [quizComplete]);

  // Add this effect for the per-question timer
useEffect(() => {
  if (!quizComplete) {
    questionIntervalRef.current = setInterval(() => {
      setQuestionTime((prev) => prev + 1);
    }, 1000);
  }
  return () => clearInterval(questionIntervalRef.current);
}, [quizComplete, questionNumber]); // Reset when question changes


  useEffect(() => {
    // Get first question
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

  // Add keypress handler for Enter key
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === 'Enter') {
        if (!showAnswer && selectedAnswer) {
          handleAnswerSubmit();
        } else if (showAnswer && !quizComplete) {
          handleNextQuestion();
        }
      }
    };

    window.addEventListener('keypress', handleKeyPress);
    return () => window.removeEventListener('keypress', handleKeyPress);
  }, [selectedAnswer, showAnswer, quizComplete]);

  // Function to update user rating in the backend
  const updateUserRating = async (newRating) => {
    try {
      setIsUpdatingRating(true);
      setUpdateError(null);
  
      const token = localStorage.getItem('token');
      console.log('Token for update:', token); // Debug token
      if (!token) {
        throw new Error('Authentication token not found');
      }
  
      const response = await fetch('/api/update_rating', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          subject: 'algebra',
          rating: newRating,
          correctCount: userStats.correctCount,
          totalQuestions: 10
        })
      });
  
      console.log('Update rating response status:', response.status); // Debug status
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to update rating');
      }
  
      const data = await response.json();
      console.log('Update rating response:', data); // Debug response
      return data;
    } catch (error) {
      console.error('Error updating rating:', error);
      setUpdateError(error.message);
      throw error;
    } finally {
      setIsUpdatingRating(false);
    }
  };

  const handleAnswerSubmit = () => {
    if (!selectedAnswer) return;

    // Store attempted question data
    setAttemptedQuestions(prev => [...prev, {
      question: currentQuestion,
      userAnswer: selectedAnswer,
      isCorrect: selectedAnswer === currentQuestion.correctAnswer
    }]);

    // Immediately proceed to next question logic
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;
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
      let calculatedNewRating = Math.round(initialRating + 30 * (Stotal - Ptotal));
      console.log(Stotal);
      console.log(Ptotal);
      console.log("New Rating: " + calculatedNewRating);
      setNewRating(calculatedNewRating);
      setQuizComplete(true);
      
      // Update rating in the backend
      updateUserRating(calculatedNewRating).catch(err => {
        console.error('Failed to update rating:', err);
      });
      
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

  if (quizComplete) {
    const correctQuestions = attemptedQuestions.filter(q => q.isCorrect);
    const wrongQuestions = attemptedQuestions.filter(q => !q.isCorrect);

    const averageCorrectRating = correctQuestions.length > 0
      ? Math.floor(correctQuestions.reduce((sum, q) => sum + parseInt(q.question.rating), 0) / correctQuestions.length)
      : 0;

    const averageWrongRating = wrongQuestions.length > 0
      ? Math.floor(wrongQuestions.reduce((sum, q) => sum + parseInt(q.question.rating), 0) / wrongQuestions.length)
      : 0;

    return (
      <div className="min-h-screen bg-gray-100 pb-12">
        <Navbar />
        <div className="max-w-5xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>

            <div className="grid grid-cols-5 gap-4 max-w-3xl mx-auto">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-blue-800">
                  Correct Answers
                </p>
                <p className="text-xl font-bold text-blue-600">
                  {userStats.correctCount} / 10
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-green-800">
                  Avg. Correct Rating
                </p>
                <p className="text-xl font-bold text-green-600">
                  {averageCorrectRating}
                </p>
              </div>
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-red-800">
                  Avg. Wrong Rating
                </p>
                <p className="text-xl font-bold text-red-600">
                  {averageWrongRating}
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-purple-800">
                  Total Time
                </p>
                <p className="text-xl font-bold text-purple-600">
                  {formatTime(timeElapsed)}
                </p>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-yellow-800">
                  New Rating
                </p>
                <p className="text-xl font-bold text-yellow-600">
                  {newRating} {isUpdatingRating && <span className="text-sm ml-1">⟳</span>}
                </p>
                {updateError && <p className="text-xs text-red-500 mt-1">{updateError}</p>}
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
                    className={`p-4 rounded-lg border ${attempt.isCorrect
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
                            className={`p-3 rounded ${option === attempt.question.correctAnswer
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
            <span className="bg-blue-100 px-3 py-1 rounded-full text-sm font-medium text-blue-800">
              ⏱️ Total: {formatTime(timeElapsed)}
            </span>
            <span className="bg-green-100 px-3 py-1 rounded-full text-sm font-medium text-green-800">
              ⏳ Current: {formatTime(questionTime)}
            </span>
            <span>Rating: {currentQuestion.rating}</span>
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

        <button
          onClick={handleAnswerSubmit}
          disabled={!selectedAnswer}
          className={`w-full p-3 rounded ${selectedAnswer
            ? 'bg-blue-500 text-white hover:bg-blue-600'
            : 'bg-gray-300 cursor-not-allowed'
            }`}
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
};

export default AlgebraQuiz;