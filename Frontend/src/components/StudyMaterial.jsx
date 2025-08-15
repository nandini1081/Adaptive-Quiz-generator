import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';

const StudyMaterialDynamic = () => {
  const { state } = useLocation();
  const [username, setUsername] = useState(state?.username || null);
  const [studyMaterials, setStudyMaterials] = useState([]);
  const [weakTopics, setWeakTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchUsername = async () => {
      try {
        const token = localStorage.getItem('token'); // Match UserProfile
        if (!token) {
          throw new Error('No authentication token found');
        }

        const response = await fetch('http://localhost:5000/profile', {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch profile data');
        }

        const profileData = await response.json();
        setUsername(profileData.username);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    if (!username) {
      fetchUsername();
    } else {
      setLoading(false); // Skip loading if username is provided via state
    }
  }, [username]);

  useEffect(() => {
    if (!username) return;

    const fetchStudyMaterials = async () => {
      try {
        const response = await fetch(`http://localhost:5000/api/study-material/${username}`);
        if (!response.ok) {
          throw new Error('Failed to fetch study materials');
        }
        const data = await response.json();
        setStudyMaterials(data.study_materials || []);
        setWeakTopics(data.weak_topics || []);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching study materials:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    fetchStudyMaterials();
  }, [username]);

  const filteredMaterials = studyMaterials.filter(material =>
    material.link.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="p-4">Loading study materials...</div>;
  if (error) return (
    <div className="p-4 text-red-500">
      {error}. <Link to="/login" className="text-blue-500 hover:underline">Login</Link>
    </div>
  );

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Study Materials for {username}</h1>
      {weakTopics.length === 0 ? (
        <p className="mb-4 text-green-600">Great job! You have no weak topics currently.</p>
      ) : (
        <>
          <p className="mb-4">Weak Topics: {weakTopics.join(', ')}</p>
          <input
            type="text"
            placeholder="Search links or topics..."
            className="border p-2 mb-4 w-full rounded"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="space-y-4">
            {filteredMaterials.length === 0 ? (
              <p>No study materials match your search.</p>
            ) : (
              filteredMaterials.map((material, index) => (
                <div key={index} className="border p-4 rounded shadow-sm hover:shadow-md transition-shadow">
                  <h2 className="font-semibold capitalize mb-1">{material.topic}</h2>
                  <a
                    href={material.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:underline break-all"
                  >
                    {material.link}
                  </a>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default StudyMaterialDynamic;