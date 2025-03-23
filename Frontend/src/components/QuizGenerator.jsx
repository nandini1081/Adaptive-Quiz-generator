// frontend/src/QuizGenerator.jsx
import React, { useState } from 'react';
import axios from 'axios';

const QuizGenerator = () => {
  console.log('QuizGenerator rendered');
  const [videoUrl, setVideoUrl] = useState('');
  const [questions, setQuestions] = useState([]);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setQuestions([]);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://127.0.0.1:5000/generate_questions',
        { video_url: videoUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setQuestions(response.data.questions);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    // <div className="p-4">
    //   <h1>Hi</h1>
    //   <h2 className="text-2xl font-bold mb-4">Generate Quiz Questions</h2>
    //   <form onSubmit={handleSubmit} className="space-y-4">
    //     <input
    //       type="text"
    //       value={videoUrl}
    //       onChange={(e) => setVideoUrl(e.target.value)}
    //       placeholder="Enter YouTube URL"
    //       className="w-full p-2 border rounded"
    //     />
    //     <button type="submit" className="bg-blue-500 text-white p-2 rounded">
    //       Generate Questions
    //     </button>
    //   </form>
    //   {error && <p className="text-red-500 mt-2">{error}</p>}
    //   {questions.length > 0 && (
    //     <div className="mt-4">
    //       <h3 className="text-xl font-semibold">Generated Questions:</h3>
    //       <ul className="list-disc pl-5">
    //         {questions.map((q, index) => (
    //           <li key={index} className="mt-2">
    //             <strong>Q{index + 1}:</strong> {q.question}<br />
    //             <strong>Answer:</strong> {q.solution}
    //           </li>
    //         ))}
    //       </ul>
    //     </div>
    //   )}
    // </div>
    // console.log('QuizGenerator rendered');
    <div>Quiz Generator Loaded!</div>
  );
};

export default QuizGenerator;