// import React from 'react';
// import Navbar from './Navbar';
// import { Link } from 'react-router-dom';

// const Explore = () => {
//   return (
//     <div className="min-h-screen bg-gray-100">
//       <Navbar />
//       <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
//         <div className="bg-white shadow rounded-lg p-6">
//           <h2 className="text-2xl font-bold mb-6">Explore</h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {/* Add this new card - JEE Mains Practice */}
//             <div className="border rounded-lg p-4">
//               <h3 className="text-lg font-semibold mb-2">JEE Mains Practice</h3>
//               <p className="text-gray-600 mb-4">Geometry and algebra practice questions</p>
//               <Link 
//                 to="/jee-mains" 
//                 className="text-blue-500 hover:text-blue-600"
//               >
//                 Start Practice →
//               </Link>
//             </div>

//             {/* Keep existing cards below */}
//             {/* Practice Sets */}
//             <div className="border rounded-lg p-4">
//               <h3 className="text-lg font-semibold mb-2">Practice Sets</h3>
//               <p className="text-gray-600 mb-4">Custom practice sets for each topic</p>
//               <button className="text-blue-500 hover:text-blue-600">
//                 Browse Practice Sets →
//               </button>
//             </div>

//             {/* Study Materials */}
//             <div className="border rounded-lg p-4">
//               <h3 className="text-lg font-semibold mb-2">Study Materials</h3>
//               <p className="text-gray-600 mb-4">Comprehensive learning resources</p>
//               <button className="text-blue-500 hover:text-blue-600">
//                 View Materials →
//               </button>
//             </div>

//             {/* Discussion Forum */}
//             <div className="border rounded-lg p-4">
//               <h3 className="text-lg font-semibold mb-2">Discussion Forum</h3>
//               <p className="text-gray-600 mb-4">Connect with other learners</p>
//               <button className="text-blue-500 hover:text-blue-600">
//                 Join Discussions →
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Explore;

import React from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';

const Explore = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Explore</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Add this new card - JEE Mains Practice */}
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">JEE Mains Practice</h3>
              <p className="text-gray-600 mb-4">Geometry and algebra practice questions</p>
              <Link 
                to="/jee-mains" 
                className="text-blue-500 hover:text-blue-600"
              >
                Start Practice →
              </Link>
            </div>

            {/* Surprise Quiz Card */}
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">Video Flashcards</h3>
              <p className="text-gray-600 mb-4">Get flashcards of video</p>
              <Link 
                to="/surprise-quiz" 
                className="text-blue-500 hover:text-blue-600"
              >
                Take Quiz →
              </Link>
            </div>

            {/* Practice Sets */}
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">Practice Sets</h3>
              <p className="text-gray-600 mb-4">Custom practice sets for each topic</p>
              <Link 
                to="/practice-sets" 
                className="text-blue-500 hover:text-blue-600"
              >
                Browse Practice Sets →
              </Link>
            </div>

            {/* Study Materials */}
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">Study Materials</h3>
              <p className="text-gray-600 mb-4">Comprehensive learning resources</p>
              <Link 
                to="/study-material" 
                className="text-blue-500 hover:text-blue-600"
              >
                View Materials →
              </Link>
            </div>

            {/* Discussion Forum */}
            <div className="border rounded-lg p-4">
              <h3 className="text-lg font-semibold mb-2">Discussion Forum</h3>
              <p className="text-gray-600 mb-4">Connect with other learners</p>
              <Link 
                to="/discussion-forum" 
                className="text-blue-500 hover:text-blue-600"
              >
                Join Discussions →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;