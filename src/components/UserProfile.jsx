import React, { useState } from 'react';
import Navbar from './Navbar';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const defaultUserData = {
  name: 'User',
  email: 'user@example.com',
  profilePhoto: null,
  ratings: {
    algebra: 100,
    geometry: 100,
    calculus: 100,
    global: 0
  },
  quizzesTaken: {
    algebra: 0,
    geometry: 0,
    calculus: 0,
    contests: 0
  },
  questionsSolved: {
    algebra: 0,
    geometry: 0,
    calculus: 0
  },
  history: {
    algebra: [0],
    geometry: [0],
    calculus: [0],
    global: [0]
  }
};

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(() => {
    const savedData = localStorage.getItem('userData');
    if (!savedData) return defaultUserData;
    
    try {
      const parsedData = JSON.parse(savedData);
      const ratings = {
        algebra:100,
        geometry: 100,
        calculus: 100,
        global: 0
      };
      const history = {
        algebra: [0],
        geometry: [0],
        calculus: [0],
        global: [0]
      };
      return {
        ...defaultUserData,
        name: parsedData.name || defaultUserData.name,
        email: parsedData.email || defaultUserData.email,
        profilePhoto: parsedData.profilePhoto || defaultUserData.profilePhoto,
        ratings,
        history
      };
    } catch (error) {
      console.error('Error parsing userData:', error);
      return defaultUserData;
    }
  });

  const [editForm, setEditForm] = useState({
    name: userData.name,
    email: userData.email,
    profilePhoto: null
  });

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm(prev => ({ ...prev, profilePhoto: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const newUserData = {
      ...userData,
      name: editForm.name,
      email: editForm.email,
      profilePhoto: editForm.profilePhoto || userData.profilePhoto
    };
    setUserData(newUserData);
    localStorage.setItem('userData', JSON.stringify(newUserData));
    setIsEditing(false);
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0
      }
    }
  };

  const globalChartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.5,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        min: 0,
        title: {
          display: true,
          text: 'Rating'
        },
        ticks: {
          stepSize: 100
        }
      },
      x: {
        title: {
          display: true,
          text: 'Contest Number'
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          {/* Profile Section */}
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center space-x-6">
              <div className="relative">
                {isEditing ? (
                  <div className="w-24 h-24 relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
                      {editForm.profilePhoto ? (
                        <img
                          src={editForm.profilePhoto}
                          alt="Profile"
                          className="w-24 h-24 rounded-full object-cover"
                        />
                      ) : (
                        <span className="text-3xl text-gray-600">{userData.name[0]}</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
                    {userData.profilePhoto ? (
                      <img
                        src={userData.profilePhoto}
                        alt="Profile"
                        className="w-24 h-24 rounded-full object-cover"
                      />
                    ) : (
                      <span className="text-3xl text-gray-600">{userData.name[0]}</span>
                    )}
                  </div>
                )}
              </div>
              <div>
                {isEditing ? (
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={editForm.name}
                      onChange={(e) => setEditForm(prev => ({ ...prev, name: e.target.value }))}
                      className="block w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                    <input
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm(prev => ({ ...prev, email: e.target.value }))}
                      className="block w-full border border-gray-300 rounded-md px-3 py-2"
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-2xl font-bold">{userData.name}</h2>
                    <p className="text-gray-600">{userData.email}</p>
                  </>
                )}
              </div>
            </div>
            <button
              onClick={() => isEditing ? handleSave() : setIsEditing(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              {isEditing ? 'Save' : 'Edit Profile'}
            </button>
          </div>

          {/* Rating Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            {Object.entries(userData.ratings).map(([subject, rating]) => (
              <div key={subject} className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium capitalize">{subject} Rating</h4>
                <p className="text-2xl font-bold text-blue-600">{rating}</p>
                <p className="text-sm text-gray-500">
                  {subject === 'global' ? 'Contests' : 'Quizzes'} taken: {
                    userData.quizzesTaken[subject === 'global' ? 'contests' : subject]
                  }
                </p>
              </div>
            ))}
          </div>

          {/* Progress Graphs */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(userData.history).map(([subject, history]) => (
              <div key={subject} className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-medium capitalize mb-2">{subject} Progress</h4>
                <Line
                  data={{
                    labels: history.map((_, i) => `Quiz ${i + 1}`),
                    datasets: [{
                      data: history,
                      borderColor: 'rgb(59, 130, 246)',
                      tension: 0.1
                    }]
                  }}
                  options={chartOptions}
                />
                <p className="text-sm text-gray-500 mt-2">
                  Questions solved: {userData.questionsSolved[subject]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile; 