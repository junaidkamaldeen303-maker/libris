import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Onboarding = ({ user, selectedRole }) => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [interests, setInterests] = useState([]);
  const [genres, setGenres] = useState([]);

  const readingInterests = ['Fiction', 'Non-Fiction', 'Fantasy', 'Sci-Fi', 'Romance', 'Thriller', 'Manga', 'Textbooks'];
  const bookGenres = ['Novels', 'Textbooks', 'Manga/Comics', 'Academic Papers', 'Short Stories', 'Poetry'];

  const handleInterestToggle = (interest) => {
    setInterests(prev => 
      prev.includes(interest) ? prev.filter(i => i !== interest) : [...prev, interest]
    );
  };

  const handleGenreToggle = (genre) => {
    setGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  const handleComplete = () => {
    // Save onboarding data to Firestore here
    toast.success('Welcome to Libris!');
    navigate(selectedRole === 'author' ? '/author' : '/reader');
  };

  if (step === 1) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-3xl font-bold text-center mb-2">Welcome to Libris, {user?.displayName || user?.email?.split('@')[0]}!</h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-8">Let's personalize your experience</p>
          
          <h2 className="text-xl font-semibold mb-4">What are your reading interests?</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {readingInterests.map(interest => (
              <button
                key={interest}
                onClick={() => handleInterestToggle(interest)}
                className={`px-4 py-2 rounded-full transition ${
                  interests.includes(interest) 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                {interest}
              </button>
            ))}
          </div>

          <button
            onClick={() => setStep(2)}
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-4">What content do you want to see?</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {bookGenres.map(genre => (
              <button
                key={genre}
                onClick={() => handleGenreToggle(genre)}
                className={`px-4 py-2 rounded-full transition ${
                  genres.includes(genre) 
                    ? 'bg-primary text-white' 
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200'
                }`}
              >
                {genre}
              </button>
            ))}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Back
            </button>
            <button
              onClick={handleComplete}
              className="flex-1 bg-primary text-white py-2 rounded-lg font-semibold hover:bg-purple-600 transition"
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default Onboarding;