import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiUser, FiBookOpen, FiClock, FiTrendingUp, FiHeart, FiBookmark } from 'react-icons/fi';
import { auth, db } from '../services/firebase';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import toast from 'react-hot-toast';

const ReaderHome = () => {
  const navigate = useNavigate();
  const [userName, setUserName] = useState('');
  const [recentBooks, setRecentBooks] = useState([]);
  const [trendingBooks, setTrendingBooks] = useState([]);
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [continueReading, setContinueReading] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    booksRead: 0,
    readingStreak: 0,
    hoursSpent: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      const user = auth.currentUser;
      if (user) {
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const name = userDoc.data()?.name || user.email.split('@')[0];
        setUserName(name);
      }

      // Fetch approved books
      const q = query(collection(db, 'books'), where('status', '==', 'approved'));
      const snapshot = await getDocs(q);
      const booksData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      
      // Simulate different sections
      setTrendingBooks(booksData.slice(0, 4));
      setRecommendedBooks(booksData.slice(4, 8));
      setContinueReading(booksData.slice(8, 12));
      setRecentBooks(booksData.slice(12, 16));
      
      // Simulate stats
      setStats({
        booksRead: booksData.length > 0 ? Math.floor(Math.random() * 50) + 10 : 0,
        readingStreak: booksData.length > 0 ? Math.floor(Math.random() * 30) + 1 : 0,
        hoursSpent: booksData.length > 0 ? Math.floor(Math.random() * 100) + 20 : 0
      });
      
      setLoading(false);
    };
    
    fetchData();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = async () => {
    await auth.signOut();
    toast.success('Logged out successfully');
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5EAD8] flex items-center justify-center">
        <div className="text-[#D4883B] text-xl">Loading your library...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5EAD8]">
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header with user greeting and logout */}
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-[#E8DDD0]">
          <div>
            <h1 className="text-2xl font-serif font-bold text-[#4A3B32]">
              Welcome back, <span className="text-[#D4883B]">{userName}</span>
            </h1>
            <p className="text-[#8B7355] text-sm mt-1">Continue your reading journey</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm text-[#8B7355] hover:text-[#D4883B] transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-10">
          <div className="relative max-w-2xl mx-auto">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4B5A0] text-lg" />
            <input
              type="text"
              placeholder="Search books, authors, or genres..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#FDF8F0] border border-[#E8DDD0] rounded-full focus:outline-none focus:border-[#D4883B] focus:ring-1 focus:ring-[#D4883B] transition-all text-[#4A3B32] placeholder:text-[#C4B5A0]"
            />
          </div>
        </form>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-[#FDF8F0] rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-2">
              <FiBookOpen className="text-[#D4883B] text-xl" />
              <h3 className="text-sm uppercase tracking-wide text-[#8B7355]">Books Read</h3>
            </div>
            <p className="text-3xl font-serif font-bold text-[#4A3B32]">{stats.booksRead}</p>
          </div>
          <div className="bg-[#FDF8F0] rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-2">
              <FiTrendingUp className="text-[#D4883B] text-xl" />
              <h3 className="text-sm uppercase tracking-wide text-[#8B7355]">Reading Streak</h3>
            </div>
            <p className="text-3xl font-serif font-bold text-[#4A3B32]">{stats.readingStreak} days</p>
          </div>
          <div className="bg-[#FDF8F0] rounded-2xl p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-2">
              <FiClock className="text-[#D4883B] text-xl" />
              <h3 className="text-sm uppercase tracking-wide text-[#8B7355]">Hours Spent</h3>
            </div>
            <p className="text-3xl font-serif font-bold text-[#4A3B32]">{stats.hoursSpent} hrs</p>
          </div>
        </div>

        {/* Continue Reading Section */}
        {continueReading.length > 0 && (
          <Section title="Continue Reading" icon={<FiBookmark />}>
            <BookGrid books={continueReading} />
          </Section>
        )}

        {/* Trending Now Section */}
        {trendingBooks.length > 0 && (
          <Section title="Trending Now" icon={<FiTrendingUp />}>
            <BookGrid books={trendingBooks} />
          </Section>
        )}

        {/* Recommended for You Section */}
        {recommendedBooks.length > 0 && (
          <Section title="Recommended for You" icon={<FiHeart />}>
            <BookGrid books={recommendedBooks} />
          </Section>
        )}

        {/* Recently Added Section */}
        {recentBooks.length > 0 && (
          <Section title="Recently Added" icon={<FiClock />}>
            <BookGrid books={recentBooks} />
          </Section>
        )}
      </div>
    </div>
  );
};

// Section Component
const Section = ({ title, icon, children }) => (
  <div className="mb-12">
    <div className="flex items-center gap-2 mb-5">
      <div className="text-[#D4883B] text-lg">{icon}</div>
      <h2 className="text-lg uppercase tracking-[0.2em] text-[#8B7355] font-medium">{title}</h2>
    </div>
    {children}
  </div>
);

// Book Grid Component
const BookGrid = ({ books }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
    {books.map((book) => (
      <Link key={book.id} to={`/read/${book.id}`} className="group">
        <div className="relative">
          {book.coverImageUrl ? (
            <img
              src={book.coverImageUrl}
              alt={book.title}
              className="w-full aspect-[2/3] object-cover rounded-lg shadow-card group-hover:shadow-hover transition-all duration-300 group-hover:-translate-y-1"
            />
          ) : (
            <div className="w-full aspect-[2/3] bg-gradient-to-br from-[#E8DDD0] to-[#D4C5B0] rounded-lg shadow-card group-hover:shadow-hover transition-all duration-300 group-hover:-translate-y-1 flex items-center justify-center">
              <span className="text-4xl opacity-50">📖</span>
            </div>
          )}
          {/* Libris badge for author books - shows on all since these are from Firestore */}
          <div className="absolute top-2 right-2 bg-[#D4883B]/90 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <span className="text-[10px]">📚</span>
            <span>Libris</span>
          </div>
        </div>
        <div className="mt-3 text-center">
          <h3 className="font-serif font-semibold text-[#4A3B32] text-sm line-clamp-1">{book.title}</h3>
          <p className="text-xs text-[#8B7355] mt-0.5 line-clamp-1">{book.authorName}</p>
        </div>
      </Link>
    ))}
  </div>
);

export default ReaderHome;