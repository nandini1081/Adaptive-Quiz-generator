import React, { useState, useEffect } from 'react';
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
    global: 100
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
    algebra: [100],
    geometry: [100],
    calculus: [100],
    global: [100]
  }
};

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState(defaultUserData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updateStatus, setUpdateStatus] = useState(''); // New state for update feedback

  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    profilePhoto: null
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const token = localStorage.getItem('token'); // Match Auth.jsx key
        if (!token) {
          throw new Error('No authentication token found');
        }

        const response = await fetch('/profile', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error('Failed to fetch profile data');
        }

        const profileData = await response.json();
        
        const transformedData = {
          name: profileData.username,
          email: profileData.email,
          profilePhoto: localStorage.getItem('profilePhoto') || null,
          ratings: {
            algebra: profileData.algebra_r,
            geometry: profileData.geometry_r,
            calculus: profileData.calculus_r,
            global: profileData.global_r
          },
          quizzesTaken: profileData.quizzes_taken,
          questionsSolved: profileData.questions_solved,
          history: profileData.rating_history
        };

        setUserData(transformedData);
        setEditForm({
          name: transformedData.name,
          email: transformedData.email,
          profilePhoto: transformedData.profilePhoto
        });
        setLoading(false);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError(err.message);
        setLoading(false);

        const savedData = localStorage.getItem('userData');
        if (savedData) {
          try {
            setUserData(JSON.parse(savedData));
          } catch (parseError) {
            console.error('Error parsing localStorage data:', parseError);
          }
        }
      }
    };

    fetchUserProfile();
  }, []);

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

  const handleSave = async () => {
    try {
      setUpdateStatus('Updating...');
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const updatedData = {
        username: editForm.name,
        email: editForm.email,
        profilePhoto: editForm.profilePhoto
      };

      const response = await fetch('/profile', {
        method: 'PUT', // Use PUT for updates
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to update profile: ${errorText}`);
      }

      const updatedProfile = await response.json();
      const newUserData = {
        ...userData,
        name: updatedProfile.username,
        email: updatedProfile.email,
        profilePhoto: updatedProfile.profilePhoto || userData.profilePhoto
      };

      setUserData(newUserData);
      localStorage.setItem('userData', JSON.stringify(newUserData));
      localStorage.setItem('profilePhoto', newUserData.profilePhoto || '');
      setUpdateStatus('Profile updated successfully!');
      setTimeout(() => setUpdateStatus(''), 3000); // Clear message after 3s
      setIsEditing(false);
    } catch (err) {
      console.error('Error updating profile:', err);
      setUpdateStatus(`Error: ${err.message}`);
      setTimeout(() => setUpdateStatus(''), 5000);
    }
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: { beginAtZero: true, min: 0 }
    }
  };

  const globalChartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2.5,
    plugins: {
      legend: { display: true, position: 'top' }
    },
    scales: {
      y: { beginAtZero: true, min: 0, title: { display: true, text: 'Rating' }, ticks: { stepSize: 100 } },
      x: { title: { display: true, text: 'Contest Number' } }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg p-6 flex items-center justify-center">
            <p>Loading profile data...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error && !userData.name) {
    return (
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="text-red-500 mb-4">Error: {error}</div>
            <p>Please try logging in again.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg p-6 mb-6">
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
                        <img src={editForm.profilePhoto} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
                      ) : (
                        <span className="text-3xl text-gray-600">{userData.name[0]}</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center">
                    {userData.profilePhoto ? (
                      <img src={userData.profilePhoto} alt="Profile" className="w-24 h-24 rounded-full object-cover" />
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
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              {isEditing ? 'Save' : 'Edit Profile'}
            </button>
          </div>

          {/* Update Status Message */}
          {updateStatus && (
            <div className={`mb-4 p-2 rounded ${updateStatus.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
              {updateStatus}
            </div>
          )}

          {/* Rating Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            {Object.entries(userData.ratings)
              .filter(([subject]) => subject !== 'global')
              .map(([subject, rating]) => (
                <div key={subject} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium capitalize">{subject} Rating</h4>
                  <p className="text-2xl font-bold text-blue-600">{rating}</p>
                  <p className="text-sm text-gray-500">
                    Quizzes taken: {userData.quizzesTaken[subject]}
                  </p>
                </div>
              ))}
          </div>

          {/* Progress Graphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(userData.history)
              .filter(([subject]) => subject !== 'global')
              .map(([subject, history]) => (
                <div key={subject} className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium capitalize mb-2">{subject} Progress</h4>
                  <Line
                    data={{
                      labels: history.map((_, i) => `${i + 1}`),
                      datasets: [{
                        label: `${subject} Rating`,
                        data: history,
                        borderColor: 'rgb(59, 130, 246)',
                        tension: 0.1
                      }]
                    }}
                    options={chartOptions}
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Questions solved: {userData.questionsSolved[subject] || 0}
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