import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/auth');
  };

  const goToProfile = () => {
    navigate('/profile');
  };

  const handleStartQuiz = (subject) => {
    navigate(`/${subject.toLowerCase()}`);
  };

  const quizSubjects = [
    {
      name: 'algebra',
      displayName: 'Algebra',
      description: 'Test your algebraic problem-solving skills',
      color: 'from-purple-500 to-purple-600',
      hoverColor: 'hover:from-purple-600 hover:to-purple-700'
    },
    {
      name: 'geometry',
      displayName: 'Geometry',
      description: 'Challenge yourself with geometric concepts',
      color: 'from-blue-500 to-blue-600',
      hoverColor: 'hover:from-blue-600 hover:to-blue-700'
    },
    {
      name: 'calculus',
      displayName: 'Calculus',
      description: 'Master the fundamentals of calculus',
      color: 'from-green-500 to-green-600',
      hoverColor: 'hover:from-green-600 hover:to-green-700'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-semibold">Quiz App</h1>
              <div className="flex space-x-4">
                <button
                  onClick={() => navigate('/home')}
                  className="px-3 py-2 rounded-md hover:bg-gray-100"
                >
                  Home
                </button>
                <div className="relative group">
                  <button
                    className="px-3 py-2 rounded-md hover:bg-gray-100"
                  >
                    Quiz
                  </button>
                  <div 
                    className="absolute hidden group-hover:block w-48 bg-white shadow-lg rounded-md mt-2 transition-all duration-500 ease-in-out"
                    style={{ transitionDelay: '0.2s' }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.display = 'none';
                      setTimeout(() => {
                        e.currentTarget.style.display = '';
                      }, 100);
                    }}
                  >
                    {quizSubjects.map((subject) => (
                      <button
                        key={subject.name}
                        onClick={() => handleStartQuiz(subject.name)}
                        className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                      >
                        {subject.displayName}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => navigate('/contest')}
                  className="px-3 py-2 rounded-md hover:bg-gray-100"
                >
                  Contest
                </button>
                <button
                  onClick={() => navigate('/explore')}
                  className="px-3 py-2 rounded-md hover:bg-gray-100"
                >
                  Explore
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={goToProfile}
                className="bg-gray-100 p-2 rounded-full hover:bg-gray-200 transition-colors duration-200"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900">Welcome to Quiz App</h2>
              <p className="mt-2 text-gray-600">Choose a subject and start your learning journey!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {quizSubjects.map((subject) => (
                <div
                  key={subject.name}
                  className="flex flex-col h-full"
                >
                  <button
                    onClick={() => handleStartQuiz(subject.name)}
                    className={`flex-1 p-6 rounded-lg shadow-md bg-gradient-to-r ${subject.color} ${subject.hoverColor} transform hover:scale-105 transition-all duration-200`}
                  >
                    <div className="text-white">
                      <h3 className="text-xl font-bold mb-2">{subject.displayName}</h3>
                      <p className="text-sm opacity-90">{subject.description}</p>
                      <div className="mt-4 inline-flex items-center text-sm font-semibold">
                        Start Quiz
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                Track your progress and improve your ratings in each subject
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home; 