import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Auth = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [userData, setUserData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [errorMessage, setErrorMessage] = useState(''); // Add state for error messages

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(''); // Clear previous error
    try {
      const endpoint = isLogin ? '/login' : '/register';
      const response = await axios.post(endpoint, userData);

      // Log success for debugging
      console.log('Success! Response:', response.data);

      // Store the access_token
      const token = response.data.access_token;
      localStorage.setItem('token', token);
      localStorage.setItem('isAuthenticated', 'true');

      if (!isLogin) {
        console.log('Registered user ID:', response.data.user_id);
      }

      navigate('/home');
    } catch (error) {
      // Capture and display backend error
      const errorMsg = error.response?.data?.error || error.message;
      console.error('Error:', errorMsg);
      setErrorMessage(errorMsg); // Set error message to display
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? 'Sign In' : 'Sign Up'}
        </h2>
        {errorMessage && (
          <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
            {errorMessage}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              name="username"
              placeholder="Username"
              className="w-full p-2 border rounded"
              value={userData.username}
              onChange={handleChange}
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={userData.email}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full p-2 border rounded"
            value={userData.password}
            onChange={handleChange}
          />
          <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
            {isLogin ? 'Sign In' : 'Sign Up'}
          </button>
        </form>
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center mt-4 text-blue-500 hover:text-blue-600"
        >
          {isLogin ? 'Need an account? Sign Up' : 'Already have an account? Sign In'}
        </button>
      </div>
    </div>
  );
};

// Add this function to check token expiration and refresh if needed
export const checkAndRefreshToken = async () => {
  try {
    const token = localStorage.getItem('token');
    if (!token) return false;
    
    // Parse the token to check expiration
    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) return false;
    
    const payload = JSON.parse(atob(tokenParts[1]));
    const expiry = payload.exp * 1000; // Convert to milliseconds
    const now = Date.now();
    
    // If token is expired or about to expire in the next 5 minutes
    if (expiry < now + 300000) {
      console.log('Token expired or about to expire, refreshing...');
      
      // Call refresh endpoint
      const response = await axios.post('/refresh', {}, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.data.access_token) {
        localStorage.setItem('token', response.data.access_token);
        console.log('Token refreshed successfully');
        return true;
      }
      return false;
    }
    
    return true;
  } catch (error) {
    console.error('Error checking/refreshing token:', error);
    return false;
  }
};

export default Auth;