import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiBookmark, 
  FiMenu, 
  FiType, 
  FiChevronLeft, 
  FiChevronRight,
  FiMonitor,
  FiGrid
} from 'react-icons/fi';
import { db } from '../services/firebase';
import { doc, getDoc, updateDoc, increment } from 'firebase/firestore';
import toast from 'react-hot-toast';

const ReadingScreen = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(100); // Placeholder
  const [showControls, setShowControls] = useState(true);
  const [fontSize, setFontSize] = useState('medium');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [content, setContent] = useState('');
  const controlsTimeoutRef = useRef(null);

  // Font size classes
  const fontSizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
    xl: 'text-xl'
  };

  // Hide controls after inactivity
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => setShowControls(false), 3000);
  };

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const bookDoc = await getDoc(doc(db, 'books', bookId));
        if (bookDoc.exists()) {
          const bookData = { id: bookDoc.id, ...bookDoc.data() };
          setBook(bookData);
          await updateDoc(doc(db, 'books', bookId), { totalReads: increment(1) });
          
          // Simulate content loading - in production, fetch actual text content
          setContent(bookData.fileUrl ? `[Content loaded from ${bookData.fileUrl}]` : 'No content available. This is a preview of the reading experience. The typography is designed for comfortable extended reading sessions with proper line height, spacing, and contrast.');
        } else {
          navigate('/reader');
        }
      } catch (error) {
        console.error("Error fetching book:", error);
        toast.error('Error loading book');
        navigate('/reader');
      } finally {
        setLoading(false);
      }
    };
    fetchBook();

    // Cleanup timeout
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [bookId, navigate]);

  const handlePageTurn = (direction) => {
    if (direction === 'next') {
      setCurrentPage(prev => Math.min(prev + 1, totalPages - 1));
    } else {
      setCurrentPage(prev => Math.max(prev - 1, 0));
    }
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5EAD8] flex items-center justify-center">
        <div className="text-text-secondary">Loading your book...</div>
      </div>
    );
  }

  if (!book) return null;

  return (
    <div 
      className="min-h-screen bg-[#F5EAD8] relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Main Reader Container - Floating */}
      <div className="max-w-7xl mx-auto px-6 py-8 min-h-screen flex flex-col">
        
        {/* Top Navigation Bar */}
        <div className={`flex items-center justify-between pb-8 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          {/* Back Button */}
          <button 
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors group"
          >
            <FiArrowLeft className="text-lg" />
            <span className="text-sm hidden sm:inline">Back</span>
          </button>

          {/* Center Logo */}
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-primary/20 rounded-md flex items-center justify-center">
              <div className="w-3 h-4 border-l-2 border-r-2 border-primary/60 rounded-sm" />
            </div>
            <span className="text-sm font-serif text-text-primary tracking-wide">Libris</span>
          </div>

          {/* Right Control Group */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleFullscreen}
              className="text-text-secondary hover:text-primary transition-colors"
              title="Fullscreen"
            >
              <FiMonitor className="text-lg" />
            </button>
            <button 
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={`transition-colors ${isBookmarked ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}
              title="Bookmark"
            >
              <FiBookmark className="text-lg" />
            </button>
            <button className="text-text-secondary hover:text-primary transition-colors" title="Table of Contents">
              <FiMenu className="text-lg" />
            </button>
            <button className="text-text-secondary hover:text-primary transition-colors" title="Typography Settings">
              <FiType className="text-lg" />
            </button>
          </div>
        </div>

        {/* Dual Page Reading Layout */}
        <div className="flex-1 flex items-center justify-center gap-4 md:gap-8 py-4">
          
          {/* Left Page */}
          <div className="flex-1 max-w-md bg-[#FDF8F0] rounded-2xl shadow-soft p-8 md:p-10 min-h-[500px] flex flex-col">
            <div className="flex-1">
              {/* Chapter Header */}
              <div className="text-center mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-text-secondary mb-2">Chapter {Math.floor(currentPage / 2) + 1}</p>
                <h2 className="text-sm uppercase tracking-wide text-text-primary font-medium">
                  The Beginning
                </h2>
              </div>
              
              {/* Body Text */}
              <div className={`${fontSizeClasses[fontSize]} text-text-secondary leading-relaxed space-y-4`}>
                <p>
                  {content.substring(0, 300)}
                </p>
                <p>
                  The warm afternoon light filtered through the tall windows, casting long shadows across the wooden floor. Dust motes danced lazily in the golden beams, suspended in time like forgotten memories.
                </p>
                <p>
                  She turned the page, the soft rustle of paper the only sound breaking the profound silence. Each word absorbed, each sentence savored.
                </p>
              </div>
            </div>
          </div>

          {/* Right Page */}
          <div className="flex-1 max-w-md bg-[#FDF8F0] rounded-2xl shadow-soft p-8 md:p-10 min-h-[500px] flex flex-col">
            <div className="flex-1">
              {/* Page Header */}
              <div className="text-center mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-text-secondary">&nbsp;</p>
              </div>
              
              {/* Body Text - Continued */}
              <div className={`${fontSizeClasses[fontSize]} text-text-secondary leading-relaxed space-y-4`}>
                <p>
                  Outside, the city hummed with distant traffic, but here, within these walls, time moved differently. Each chapter unfolded like a promise, each paragraph a revelation.
                </p>
                <p>
                  The protagonist's journey mirrored something deeper—a reflection of the reader's own unspoken desires and hidden fears. Every turn of the page brought them closer to an inevitable truth.
                </p>
                <p>
                  And so the story continued, weaving its spell, page by page, until the final words settled like dust on a forgotten shelf.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Page Indicator + Decorative Quote */}
        <div className={`flex justify-between items-center pt-6 transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          
          {/* Left: Page Indicator + Progress */}
          <div className="flex items-center gap-4">
            <div className="text-xs text-text-secondary">
              Page {currentPage + 1} of {totalPages}
            </div>
            <div className="w-24 h-px bg-warm-border">
              <div 
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${((currentPage + 1) / totalPages) * 100}%` }}
              />
            </div>
          </div>

          {/* Center: Left Side Dot Controls (Theme Switcher) */}
          <div className="flex gap-2">
            {['theme-1', 'theme-2', 'theme-3'].map((theme, idx) => (
              <button
                key={idx}
                className="w-2 h-2 rounded-full bg-text-secondary/30 hover:bg-primary transition-colors"
                title="Theme option"
              />
            ))}
          </div>

          {/* Right: Decorative Quote Mark */}
          <div className="text-7xl font-serif text-text-secondary/10 select-none">
            ❝
          </div>
        </div>

        {/* Page Turn Buttons - Floating */}
        <div className={`fixed top-1/2 -translate-y-1/2 left-4 right-4 pointer-events-none transition-opacity duration-300 ${showControls ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex justify-between max-w-7xl mx-auto pointer-events-auto">
            <button
              onClick={() => handlePageTurn('prev')}
              className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm shadow-soft flex items-center justify-center text-text-secondary hover:text-primary hover:bg-white transition-all duration-200"
              disabled={currentPage === 0}
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button
              onClick={() => handlePageTurn('next')}
              className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-sm shadow-soft flex items-center justify-center text-text-secondary hover:text-primary hover:bg-white transition-all duration-200"
              disabled={currentPage === totalPages - 1}
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReadingScreen;