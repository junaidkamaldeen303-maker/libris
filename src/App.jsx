import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Navbar from './components/layout/Navbar';
import { auth, db } from './services/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { Toaster } from 'react-hot-toast';

// Pages
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import ReaderHome from './pages/ReaderHome';
import AuthorHome from './pages/AuthorHome';
import AdminHome from './pages/AdminHome';
import ReadingScreen from './pages/ReadingScreen';
import SearchResults from './pages/SearchResults';

function AppContent() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        setUser(user);
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const userRole = userDoc.data()?.role || 'reader';
          setRole(userRole);
        } catch (error) {
          console.error("Error fetching user role:", error);
          setRole('reader');
        }
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5EAD8] flex items-center justify-center">
        <div className="text-[#D4883B] text-xl">Loading...</div>
      </div>
    );
  }

  // Show Navbar only when user is NOT logged in
  const showNavbar = !user;

  return (
    <div className="min-h-screen bg-[#F5EAD8]">
      {showNavbar && <Navbar user={user} role={role} />}
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Auth initialIsLogin={true} />} />
        <Route path="/signup" element={<Auth initialIsLogin={false} />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/reader" element={user && role === 'reader' ? <ReaderHome /> : <Navigate to="/" />} />
        <Route path="/author" element={user && role === 'author' ? <AuthorHome /> : <Navigate to="/" />} />
        <Route path="/admin" element={user && role === 'admin' ? <AdminHome /> : <Navigate to="/" />} />
        <Route path="/read/:bookId" element={user ? <ReadingScreen /> : <Navigate to="/login" />} />
      </Routes>
      <Toaster position="top-right" toastOptions={{ duration: 4000 }} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;