import React from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/auth');
  };

  return (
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
                <button className="px-3 py-2 rounded-md hover:bg-gray-100">
                  Quiz
                </button>
                <div className="absolute hidden group-hover:block w-48 bg-white shadow-lg rounded-md mt-2">
                  <button
                    onClick={() => navigate('/quiz/algebra')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Algebra
                  </button>
                  <button
                    onClick={() => navigate('/quiz/geometry')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Geometry
                  </button>
                  <button
                    onClick={() => navigate('/quiz/calculus')}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Calculus
                  </button>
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
              onClick={() => navigate('/profile')}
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
  );
};

export default Navbar; 