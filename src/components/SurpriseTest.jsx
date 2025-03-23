import React, { useState } from 'react';
import Navbar from './Navbar';
import axios from 'axios';

const SurpriseTest = () => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [urlError, setUrlError] = useState('');
  const [loading, setLoading] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [answers, setAnswers] = useState({});

  const validateUrl = (url) => {
    // Basic YouTube URL validation
    const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
    return youtubeRegex.test(url);
  };

  const handleUrlChange = (e) => {
    const url = e.target.value;
    setYoutubeUrl(url);
    if (url && !validateUrl(url)) {
      setUrlError('Please enter a valid YouTube URL');
    } else {
      setUrlError('');
    }
  };

  const generateQuestions = async () => {
    setLoading(true);
    try {
      // Call your backend API to process the video and generate questions
      const response = await axios.post('/api/generate-questions', {
        videoUrl: youtubeUrl
      });

      setQuestions(response.data.questions);
      setQuizStarted(true);
    } catch (error) {
      setUrlError('Failed to generate questions. Please try again.');
      console.error('Error generating questions:', error);
    }
    setLoading(false);
  };

  const handleAnswerSelect = (answer) => {
    setAnswers({
      ...answers,
      [currentQuestion]: answer
    });
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate final score
      let finalScore = 0;
      questions.forEach((question, index) => {
        if (answers[index] === question.correctAnswer) {
          finalScore += 1;
        }
      });
      setScore(finalScore);
      setShowScore(true);
    }
  };

  const renderQuestion = () => {
    const question = questions[currentQuestion];
    return (
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Question {currentQuestion + 1} of {questions.length}</h3>
        <p className="text-lg">{question.text}</p>
        <div className="space-y-2">
          {question.options.map((option, index) => (
            <div key={index} className="flex items-center">
              <input
                type="radio"
                id={`option-${index}`}
                name="answer"
                value={option}
                checked={answers[currentQuestion] === option}
                onChange={() => handleAnswerSelect(option)}
                className="mr-2"
              />
              <label htmlFor={`option-${index}`}>{option}</label>
            </div>
          ))}
        </div>
        <button
          onClick={handleNextQuestion}
          disabled={!answers[currentQuestion]}
          className="mt-4 bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {currentQuestion + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    );
  };

  const renderScore = () => {
    return (
      <div className="text-center space-y-4">
        <h3 className="text-2xl font-bold">Quiz Complete!</h3>
        <p className="text-xl">Your score: {score} out of {questions.length}</p>
        <p className="text-lg">Percentage: {((score / questions.length) * 100).toFixed(2)}%</p>
        <button
          onClick={() => {
            setQuizStarted(false);
            setShowScore(false);
            setCurrentQuestion(0);
            setAnswers({});
            setYoutubeUrl('');
          }}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors"
        >
          Take Another Quiz
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Surprise Quiz</h2>
          
          {!quizStarted ? (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold mb-2">Instructions</h3>
                <ul className="list-disc pl-5 text-gray-600">
                  <li>This is a surprise quiz based on your learning progress</li>
                  <li>Answer all questions to the best of your knowledge</li>
                  <li>Each question carries equal marks</li>
                  <li>There is no negative marking</li>
                </ul>
              </div>

              <div className="space-y-2">
                <label htmlFor="youtube-url" className="block text-sm font-medium text-gray-700">
                  Enter YouTube Video URL
                </label>
                <input
                  type="url"
                  id="youtube-url"
                  value={youtubeUrl}
                  onChange={handleUrlChange}
                  placeholder="Paste Youtube Video URL Here"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                />
                {urlError && (
                  <p className="text-red-500 text-sm">{urlError}</p>
                )}
              </div>

              <div className="mt-6">
                <button 
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  onClick={generateQuestions}
                  disabled={!youtubeUrl || urlError || loading}
                >
                  {loading ? 'Generating Quiz...' : 'Start Quiz'}
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-6">
              {showScore ? renderScore() : renderQuestion()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SurpriseTest; 