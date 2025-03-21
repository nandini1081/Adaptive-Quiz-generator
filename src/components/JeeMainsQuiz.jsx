import React, { useState, useEffect, useRef } from 'react';
import Navbar from './Navbar';
import JeeMainsQuestions from '../data/JeeMains';
import { useNavigate } from 'react-router-dom';


// Timer formatting function
const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

const JeeMainsQuiz = () => {
  const navigate = useNavigate();
  const [currentQuestionId, setCurrentQuestionId] = useState('1');
  const [userAnswers, setUserAnswers] = useState({});
  const [selectedOption, setSelectedOption] = useState(null);
  const [showSolution, setShowSolution] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);

  // Timer states
  const [totalTimeElapsed, setTotalTimeElapsed] = useState(0);
  const [questionTimeElapsed, setQuestionTimeElapsed] = useState(0);
  const totalIntervalRef = useRef();
  const questionIntervalRef = useRef();

  const currentQuestion = JeeMainsQuestions.find(q => q.id === currentQuestionId);

  // Total timer effect
  useEffect(() => {
    totalIntervalRef.current = setInterval(() => {
      setTotalTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(totalIntervalRef.current);
  }, []);

  // Question timer effect
  useEffect(() => {
    setQuestionTimeElapsed(0); // Reset on question change
    questionIntervalRef.current = setInterval(() => {
      setQuestionTimeElapsed((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(questionIntervalRef.current);
  }, [currentQuestionId]);

  const handleOptionClick = (option) => {
    if (!userAnswers[currentQuestionId]) {
      const isCorrect = option === currentQuestion.correctAnswer;
      setUserAnswers(prev => ({
        ...prev,
        [currentQuestionId]: {
          status: isCorrect ? 'correct' : 'wrong',
          selected: option
        }
      }));
      setSelectedOption(option);
    }
  };

  const handleNext = () => {
    const nextId = parseInt(currentQuestionId, 10) + 1;
    if (nextId <= JeeMainsQuestions.length) {
      setCurrentQuestionId(String(nextId));
      setSelectedOption(null);
      setShowSolution(false);
    }
  };

  const handlePrev = () => {
    const prevId = parseInt(currentQuestionId, 10) - 1;
    if (prevId >= 1) {
      setCurrentQuestionId(String(prevId));
      setSelectedOption(null);
      setShowSolution(false);
    }
  };

  const handleSubmitQuiz = () => {
    clearInterval(totalIntervalRef.current);
    clearInterval(questionIntervalRef.current);
    setQuizComplete(true);
  };

  const getQuizStats = () => {
    const totalQuestions = JeeMainsQuestions.length;
    const attempted = Object.keys(userAnswers).length;
    const correct = Object.values(userAnswers).filter(a => a.status === 'correct').length;
    const wrong = attempted - correct;
    const unattempted = totalQuestions - attempted;

    return {
      totalQuestions,
      attempted,
      correct,
      wrong,
      unattempted
    };
  };

  if (quizComplete) {
    const stats = getQuizStats();
    
    return (
      <div className="min-h-screen bg-gray-100 pb-12">
        <Navbar />
        <div className="max-w-4xl mx-auto mt-8 p-6 bg-white rounded-lg shadow-lg">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Quiz Complete!</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-blue-800">Total Questions</p>
                <p className="text-2xl font-bold text-blue-600">{stats.totalQuestions}</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-green-800">Correct Answers</p>
                <p className="text-2xl font-bold text-green-600">{stats.correct}</p>
              </div>
              
              <div className="bg-red-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-red-800">Wrong Answers</p>
                <p className="text-2xl font-bold text-red-600">{stats.wrong}</p>
              </div>
              
              <div className="bg-yellow-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-yellow-800">Unattempted</p>
                <p className="text-2xl font-bold text-yellow-600">{stats.unattempted}</p>
              </div>
              
              <div className="bg-purple-50 p-4 rounded-lg">
                <p className="text-base font-semibold text-purple-800">Total Time</p>
                <p className="text-2xl font-bold text-purple-600">{formatTime(totalTimeElapsed)}</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/home')}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) return <div>Question not found</div>;

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="flex max-w-7xl mx-auto p-4 gap-4">
        {/* Main Question Section */}
        <div className="flex-1 bg-white p-6 rounded-lg shadow-lg">
          <div className="mb-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Question ID: {currentQuestion.id}</span>
              <span className="bg-blue-100 px-3 py-1 rounded-full text-sm font-medium text-blue-800">
                ⏱️ Total: {formatTime(totalTimeElapsed)}
              </span>
              <span className="bg-green-100 px-3 py-1 rounded-full text-sm font-medium text-green-800">
                ⏳ Current: {formatTime(questionTimeElapsed)}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={parseInt(currentQuestionId, 10) === 1}
                className={`px-3 py-1 rounded ${
                  parseInt(currentQuestionId, 10) === 1
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                ← Previous
              </button>
              <button
                onClick={handleNext}
                disabled={parseInt(currentQuestionId, 10) === JeeMainsQuestions.length}
                className={`px-3 py-1 rounded ${
                  parseInt(currentQuestionId, 10) === JeeMainsQuestions.length
                    ? 'bg-gray-300 cursor-not-allowed'
                    : 'bg-blue-500 hover:bg-blue-600 text-white'
                }`}
              >
                Next →
              </button>
              <button
                onClick={handleSubmitQuiz}
                className="px-4 py-1 rounded bg-green-500 hover:bg-green-600 text-white ml-4"
              >
                Submit Quiz
              </button>
            </div>
          </div>

          <h2 className="text-xl font-semibold mb-4">{currentQuestion.question}</h2>
          
          {currentQuestion.imageInQuestion && (
            <img
              src={currentQuestion.imageInQuestion}
              alt="Question diagram"
              className="mb-4 max-w-full h-auto rounded-lg border"
            />
          )}

          <div className="space-y-2 mb-6">
            {currentQuestion.options.map((option) => {
              const isCorrect = option === currentQuestion.correctAnswer;
              const isSelected = selectedOption === option;
              const isAnswered = userAnswers[currentQuestionId];
              
              return (
                <button
                  key={option}
                  onClick={() => handleOptionClick(option)}
                  className={`w-full p-3 text-left rounded transition-colors ${
                    isAnswered && isSelected
                      ? isCorrect
                        ? 'bg-green-200 text-green-800'
                        : 'bg-red-200 text-red-800'
                      : isAnswered && isCorrect
                      ? 'bg-green-100 border border-green-300'
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  disabled={!!userAnswers[currentQuestionId]}
                >
                  {option}
                </button>
              );
            })}
          </div>

          {/* Solution Section */}
          <div className="mb-6">
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              {showSolution ? 'Hide Solution' : 'Show Solution'}
            </button>
            {showSolution && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                <p className="mb-4 whitespace-pre-wrap">
                  {currentQuestion.solution || "Solution not available"}
                </p>
                {currentQuestion.imageInSolution && (
                  <img
                    src={currentQuestion.imageInSolution}
                    alt="Solution diagram"
                    className="mt-2 max-w-full h-auto rounded-lg border"
                  />
                )}
              </div>
            )}
          </div>
        </div>

        {/* Question Navigator Grid */}
        <div className="w-64 bg-white p-4 rounded-lg shadow-lg h-fit sticky top-4">
          <h3 className="text-lg font-semibold mb-4">Question Navigator</h3>
          <div className="grid grid-cols-5 gap-2">
            {JeeMainsQuestions.map((q) => {
              const answerState = userAnswers[q.id]?.status;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentQuestionId(q.id);
                    setSelectedOption(userAnswers[q.id]?.selected || null);
                    setShowSolution(false);
                  }}
                  className={`p-2 rounded text-sm transition-colors ${
                    answerState === 'correct'
                      ? 'bg-green-200 hover:bg-green-300'
                      : answerState === 'wrong'
                      ? 'bg-red-200 hover:bg-red-300'
                      : 'bg-gray-100 hover:bg-gray-200'
                  } ${currentQuestionId === q.id ? 'ring-2 ring-blue-500' : ''}`}
                >
                  {q.id}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JeeMainsQuiz;