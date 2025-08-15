import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';

// Create Axios instance with backend URL
const api = axios.create({
  baseURL: 'http://localhost:5000', // Backend port
});

const DiscussionForum = () => {
  const [threads, setThreads] = useState([]);
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadContent, setNewThreadContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedThread, setSelectedThread] = useState(null);
  const [newMessageContent, setNewMessageContent] = useState('');
  const [username, setUsername] = useState('');
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [isLoadingThreads, setIsLoadingThreads] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate();

  // Fetch username from profile on mount with retry (similar to Contests.jsx)
  useEffect(() => {
    const fetchProfile = async (retries = 3, delay = 1000) => {
      const token = localStorage.getItem('token');
      if (!token) {
        console.warn('No JWT token found, using fallback username');
        setUsername('testuser');
        setIsLoadingProfile(false);
        return;
      }
      try {
        const res = await api.get('/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsername(res.data.username);
        console.log('Username fetched:', res.data.username);
        setIsLoadingProfile(false);
      } catch (error) {
        console.error('Error fetching profile:', error.response?.data || error.message);
        if (error.response?.status === 401) {
          localStorage.removeItem('token');
          setErrorMessage('Session expired. Please log in again.');
          setUsername('testuser');
          setIsLoadingProfile(false);
        } else if (retries > 0) {
          console.log(`Retrying profile fetch (${retries} retries left)...`);
          setTimeout(() => fetchProfile(retries - 1, delay * 2), delay);
        } else {
          setErrorMessage('Failed to fetch profile. Using fallback.');
          setUsername('testuser');
          setIsLoadingProfile(false);
        }
      }
    };
    fetchProfile();
  }, []);

  // Fetch threads with optional search
  const fetchThreads = async (search = '') => {
    setIsLoadingThreads(true);
    try {
      const url = `/api/discussion_threads${search ? `?search=${encodeURIComponent(search)}` : ''}`;
      const res = await api.get(url);
      setThreads(res.data.threads || []);
      setIsLoadingThreads(false);
    } catch (error) {
      console.error('Error fetching threads:', error.response?.data || error.message);
      setErrorMessage('Failed to load discussion threads.');
      setIsLoadingThreads(false);
    }
  };

  useEffect(() => {
    fetchThreads(searchQuery);
  }, [searchQuery]);

  const handleAddThread = async () => {
    if (!newThreadTitle.trim() || !newThreadContent.trim()) {
      setErrorMessage('Please enter both title and content for the new thread.');
      return;
    }
    const token = localStorage.getItem('token');
    console.log('JWT Token:', token); // Add this
    if (!token) {
      setErrorMessage('Please log in to create a thread.');
      setTimeout(() => navigate('/auth'), 2000);
      return;
    }
    try {
      const res = await api.post('/api/discussion_threads', {
        title: newThreadTitle,
        content: newThreadContent
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setThreads([res.data, ...threads]);
      setNewThreadTitle('');
      setNewThreadContent('');
      setSelectedThread(res.data);
      setErrorMessage(null);
    } catch (error) {
      console.error('Error creating thread:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        setErrorMessage('Session expired. Redirecting to login...');
        setTimeout(() => navigate('/auth'), 2000);
      } else {
        setErrorMessage(error.response?.data?.error || 'Failed to create thread.');
      }
    }
  };

  const handleAddMessage = async () => {
    if (!newMessageContent.trim()) {
      setErrorMessage('Please enter a message.');
      return;
    }
    if (!selectedThread) {
      setErrorMessage('Please select a thread.');
      return;
    }
    const token = localStorage.getItem('token');
    if (!token) {
      setErrorMessage('Please log in to post a message.');
      setTimeout(() => navigate('/auth'), 2000);
      return;
    }
    try {
      const res = await api.post(`/api/discussion_threads/${selectedThread._id}/messages`, {
        content: newMessageContent,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const updatedThread = {
        ...selectedThread,
        messages: [...(selectedThread.messages || []), res.data.message],
      };
      setSelectedThread(updatedThread);
      setThreads(prevThreads =>
        prevThreads.map(thread =>
          thread._id === selectedThread._id ? updatedThread : thread
        )
      );
      setNewMessageContent('');
      setErrorMessage(null);
    } catch (error) {
      console.error('Error adding message:', error.response?.data || error.message);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        setErrorMessage('Session expired. Redirecting to login...');
        setTimeout(() => navigate('/auth'), 2000);
      } else {
        setErrorMessage(error.response?.data?.error || 'Failed to post message.');
      }
    }
  };

  if (isLoadingProfile) {
    return (
      <div className="min-h-screen bg-gray-100 p-6">
        <Navbar />
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Discussion Forum</h1>

        {errorMessage && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {errorMessage}
          </div>
        )}

        <div className="mb-6">
          <input
            type="text"
            placeholder="Search threads..."
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="mb-6 bg-white shadow rounded-lg p-6">
          <input
            type="text"
            placeholder="Thread title"
            className="w-full p-3 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={newThreadTitle}
            onChange={e => setNewThreadTitle(e.target.value)}
          />
          <textarea
            className="w-full p-3 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
            placeholder="Start a new discussion..."
            value={newThreadContent}
            onChange={e => setNewThreadContent(e.target.value)}
          />
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:bg-gray-400"
            onClick={handleAddThread}
            disabled={username === 'testuser'}
          >
            Post Thread
          </button>
        </div>

        <div className="flex flex-col md:flex-row md:space-x-6">
          <div className="md:w-1/3 bg-white shadow rounded-lg p-6 mb-6 md:mb-0 max-h-[500px] overflow-y-auto">
            {isLoadingThreads ? (
              <p>Loading threads...</p>
            ) : threads.length > 0 ? (
              threads.map(thread => (
                <div
                  key={thread._id}
                  className={`p-4 mb-3 rounded-lg cursor-pointer hover:bg-gray-100 ${
                    selectedThread?._id === thread._id ? 'bg-gray-200' : ''
                  }`}
                  onClick={() => setSelectedThread(thread)}
                >
                  <h3 className="font-semibold text-lg">{thread.title}</h3>
                  <p className="text-sm text-gray-600">{thread.messages?.length || 0} messages</p>
                </div>
              ))
            ) : (
              <p>No threads found.</p>
            )}
          </div>

          <div className="md:w-2/3 bg-white shadow rounded-lg p-6 max-h-[500px] overflow-y-auto">
            {selectedThread ? (
              <>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">{selectedThread.title}</h2>
                <div className="mb-4 max-h-[300px] overflow-y-auto border rounded-lg p-4 bg-gray-50">
                  {selectedThread.messages?.length > 0 ? (
                    selectedThread.messages.map((msg, idx) => (
                      <div key={idx} className="mb-3 border-b pb-2">
                        <p className="font-semibold text-gray-800">{msg.username}</p>
                        <p className="text-gray-700">{msg.content}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(msg.timestamp).toLocaleString()}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-600">No messages yet.</p>
                  )}
                </div>
                <textarea
                  className="w-full p-3 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-green-500"
                  rows="4"
                  placeholder="Write a reply..."
                  value={newMessageContent}
                  onChange={e => setNewMessageContent(e.target.value)}
                />
                <button
                  className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-400"
                  onClick={handleAddMessage}
                  disabled={username === 'testuser'}
                >
                  Post Reply
                </button>
              </>
            ) : (
              <p className="text-gray-600">Select a thread to view messages.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionForum;