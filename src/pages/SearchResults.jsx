import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { FiSearch, FiArrowLeft, FiBookOpen } from 'react-icons/fi';
import { auth, db } from '../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { searchAllExternalApis } from '../services/bookApis';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [librisBooks, setLibrisBooks] = useState([]);
  const [externalBooks, setExternalBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all'); // 'all', 'libris', 'external'

  useEffect(() => {
    if (queryParam) {
      performSearch(queryParam);
    }
  }, [queryParam]);

  const performSearch = async (query) => {
    setLoading(true);
    
    // Search Libris (Firestore) books
    const librisQuery = query(
      collection(db, 'books'), 
      where('status', '==', 'approved')
    );
    const snapshot = await getDocs(librisQuery);
    const allLibrisBooks = snapshot.docs.map(doc => ({ 
      id: doc.id, 
      ...doc.data(),
      source: 'libris',
      sourceName: 'Libris Author'
    }));
    
    // Filter Libris books by search query
    const filteredLibris = allLibrisBooks.filter(book => 
      book.title?.toLowerCase().includes(query.toLowerCase()) ||
      book.authorName?.toLowerCase().includes(query.toLowerCase()) ||
      book.description?.toLowerCase().includes(query.toLowerCase())
    );
    setLibrisBooks(filteredLibris);
    
    // Search External APIs
    const externalResults = await searchAllExternalApis(query);
    setExternalBooks(externalResults);
    
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const renderBookCard = (book, isLibris = true) => (
    <Link 
      key={book.id} 
      to={isLibris && book.fileUrl ? `/read/${book.id}` : '#'}
      className={`group ${!isLibris || !book.fileUrl ? 'cursor-default' : ''}`}
    >
      <div className="relative">
        {book.coverImageUrl ? (
          <img
            src={book.coverImageUrl}
            alt={book.title}
            className="w-full aspect-[2/3] object-cover rounded-lg shadow-card transition-all duration-300 group-hover:shadow-hover"
          />
        ) : (
          <div className="w-full aspect-[2/3] bg-gradient-to-br from-[#E8DDD0] to-[#D4C5B0] rounded-lg shadow-card flex items-center justify-center">
            <span className="text-4xl opacity-50">📖</span>
          </div>
        )}
        
        {/* Source Badge */}
        <div className={`absolute top-2 right-2 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1 ${
          isLibris ? 'bg-[#D4883B]' : 'bg-[#8B7355]/90'
        }`}>
          {isLibris ? (
            <>
              <span className="text-[10px]">📚</span>
              <span>Libris</span>
            </>
          ) : (
            <>
              <span className="text-[10px]">🌐</span>
              <span>{book.sourceName}</span>
            </>
          )}
        </div>
      </div>
      <div className="mt-3 text-center">
        <h3 className="font-serif font-semibold text-[#4A3B32] text-sm line-clamp-1">{book.title}</h3>
        <p className="text-xs text-[#8B7355] mt-0.5 line-clamp-1">{book.authorName}</p>
        {!isLibris && (
          <p className="text-xs text-[#C4B5A0] mt-1 line-clamp-2">{book.description}</p>
        )}
        {isLibris && !book.fileUrl && (
          <p className="text-xs text-[#C4B5A0] mt-1">Preview only</p>
        )}
      </div>
    </Link>
  );

  const totalResults = librisBooks.length + externalBooks.length;
  const showExternal = activeTab === 'all' || activeTab === 'external';
  const showLibris = activeTab === 'all' || activeTab === 'libris';

  return (
    <div className="min-h-screen bg-[#F5EAD8]">
      <div className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header with back button */}
        <div className="flex items-center gap-4 mb-6">
          <Link to="/reader" className="text-[#8B7355] hover:text-[#D4883B] transition-colors">
            <FiArrowLeft className="text-xl" />
          </Link>
          <h1 className="text-2xl font-serif font-bold text-[#4A3B32]">Search Results</h1>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="mb-8">
          <div className="relative max-w-2xl">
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

        {/* Results count */}
        {!loading && (
          <div className="mb-6">
            <p className="text-[#8B7355] text-sm">
              Found <span className="font-semibold text-[#D4883B]">{totalResults}</span> results for "{queryParam}"
            </p>
          </div>
        )}

        {/* Tabs */}
        {!loading && totalResults > 0 && (
          <div className="flex gap-4 mb-8 border-b border-[#E8DDD0]">
            {['all', 'libris', 'external'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 px-2 text-sm font-medium transition-colors ${
                  activeTab === tab
                    ? 'text-[#D4883B] border-b-2 border-[#D4883B]'
                    : 'text-[#8B7355] hover:text-[#4A3B32]'
                }`}
              >
                {tab === 'all' && 'All Results'}
                {tab === 'libris' && `Libris Authors (${librisBooks.length})`}
                {tab === 'external' && `External Sources (${externalBooks.length})`}
              </button>
            ))}
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="text-[#D4883B] text-xl">Searching...</div>
          </div>
        ) : totalResults === 0 ? (
          <div className="text-center py-20">
            <FiBookOpen className="text-6xl text-[#C4B5A0] mx-auto mb-4" />
            <h2 className="text-xl font-serif text-[#4A3B32] mb-2">No results found</h2>
            <p className="text-[#8B7355]">Try different keywords or browse our collections</p>
          </div>
        ) : (
          <>
            {/* Libris Books Section */}
            {showLibris && librisBooks.length > 0 && (
              <div className="mb-12">
                <h2 className="text-lg uppercase tracking-[0.2em] text-[#D4883B] font-medium mb-5 flex items-center gap-2">
                  <span>📚</span> Libris Authors
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {librisBooks.map(book => renderBookCard(book, true))}
                </div>
              </div>
            )}

            {/* External Books Section */}
            {showExternal && externalBooks.length > 0 && (
              <div>
                <h2 className="text-lg uppercase tracking-[0.2em] text-[#8B7355] font-medium mb-5 flex items-center gap-2">
                  <span>🌐</span> From External Sources
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                  {externalBooks.map(book => renderBookCard(book, false))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default SearchResults;