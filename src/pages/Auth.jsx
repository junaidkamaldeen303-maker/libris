import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { auth, db, googleProvider, resetPassword } from '../services/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithRedirect,
  getRedirectResult
} from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { getFirebaseErrorMessage } from '../utils/authErrors';
import toast from 'react-hot-toast';

const Auth = ({ initialIsLogin = true }) => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const roleFromUrl = searchParams.get('role');
  
  const [isLogin, setIsLogin] = useState(initialIsLogin);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState(roleFromUrl || 'reader');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [penName, setPenName] = useState('');
  const [payoutEmail, setPayoutEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  const isAuthorSignup = !isLogin && selectedRole === 'author';

  // Check if user is already logged in on page load
  useEffect(() => {
    const checkUser = async () => {
      const user = auth.currentUser;
      console.log("Current user on page load:", user?.email);
      
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          const role = userDoc.data()?.role || 'reader';
          console.log("User role:", role);
          
          if (role === 'author') navigate('/author');
          else if (role === 'admin') navigate('/admin');
          else navigate('/reader');
        } catch (err) {
          console.error("Error checking user:", err);
        }
      }
      setAuthChecking(false);
    };
    
    checkUser();
  }, [navigate]);

  // Handle Google Redirect result when user returns from Google
  useEffect(() => {
    const handleRedirect = async () => {
      console.log("Checking for redirect result...");
      try {
        const result = await getRedirectResult(auth);
        console.log("Redirect result:", result);
        
        if (result) {
          const user = result.user;
          console.log("Google user signed in:", user.email);
          
          // Check if user exists in Firestore
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          
          if (!userDoc.exists()) {
            // Create new user document
            const userData = {
              email: user.email,
              name: user.displayName || user.email.split('@')[0],
              role: 'reader',
              createdAt: new Date().toISOString(),
              uid: user.uid,
              emailVerified: true,
              library: [],
            };
            await setDoc(doc(db, 'users', user.uid), userData);
            console.log("New user created in Firestore");
          }
          
          toast.success(`Welcome, ${user.displayName || user.email}`);
          navigate('/reader');
        }
      } catch (err) {
        console.error("Redirect error:", err);
        toast.error(getFirebaseErrorMessage(err.code));
      }
    };
    
    handleRedirect();
  }, [navigate]);

  const handleEmailPasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // LOGIN
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        const userDoc = await getDoc(doc(db, 'users', user.uid));
        const role = userDoc.data()?.role || 'reader';
        
        if (role === 'author') navigate('/author');
        else if (role === 'admin') navigate('/admin');
        else navigate('/reader');
        
        toast.success(`Welcome back, ${user.email}`);
      } else {
        // SIGNUP
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        const userData = {
          email,
          name,
          role: selectedRole,
          createdAt: new Date().toISOString(),
          uid: user.uid,
          emailVerified: true,
          interests: [],
          genres: [],
        };
        
        if (selectedRole === 'author') {
          userData.penName = penName || name;
          userData.payoutEmail = payoutEmail || email;
          userData.uploadedBooks = [];
          userData.totalEarnings = 0;
        } else {
          userData.library = [];
          userData.readingHistory = [];
        }
        
        await setDoc(doc(db, 'users', user.uid), userData);
        
        toast.success('Account created successfully!');
        
        if (selectedRole === 'author') navigate('/author');
        else navigate('/reader');
      }
    } catch (err) {
      const errorMessage = getFirebaseErrorMessage(err.code);
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError('');
    try {
      // Full page redirect to Google - no popup
      await signInWithRedirect(auth, googleProvider);
      // The page will completely leave your app
      // When user returns, the useEffect above will handle it
    } catch (err) {
      console.error("Google redirect error:", err);
      const errorMessage = getFirebaseErrorMessage(err.code);
      setError(errorMessage);
      toast.error(errorMessage);
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    
    setLoading(true);
    try {
      await resetPassword(email);
      toast.success(`Password reset email sent to ${email}`);
      setShowForgotPassword(false);
    } catch (err) {
      const errorMessage = getFirebaseErrorMessage(err.code);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  if (authChecking) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-primary text-xl">Loading...</div>
      </div>
    );
  }

  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
          <h1 className="text-2xl font-bold text-center mb-4">Reset Password</h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
            Enter your email to receive a password reset link.
          </p>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 mb-4"
          />
          <button
            onClick={handleForgotPassword}
            disabled={loading}
            className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send Reset Email'}
          </button>
          <button
            onClick={() => setShowForgotPassword(false)}
            className="w-full mt-3 text-gray-500 hover:text-primary transition"
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-primary text-center mb-2">Libris</h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-8">
          {isLogin ? 'Welcome back' : `Sign up as ${selectedRole === 'author' ? 'an Author' : 'a Reader'}`}
        </p>

        <form onSubmit={handleEmailPasswordSubmit} className="space-y-4">
          {!isLogin && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />
          )}
          
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />
          
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-primary"
            required
          />

          {isAuthorSignup && (
            <>
              <input
                type="text"
                placeholder="Pen Name (optional)"
                value={penName}
                onChange={(e) => setPenName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
              <input
                type="email"
                placeholder="Payout Email"
                value={payoutEmail}
                onChange={(e) => setPayoutEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
              />
            </>
          )}

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-purple-600 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? 'Loading...' : (isLogin ? 'Login' : `Sign up as ${selectedRole === 'author' ? 'Author' : 'Reader'}`)}
          </button>
        </form>

        {/* Google Sign In - Full Page Redirect Method */}
        <button
          onClick={handleGoogleSignIn}
          disabled={loading}
          className="w-full mt-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 font-semibold py-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary hover:underline"
          >
            {isLogin ? 'Create new account' : 'Already have an account? Login'}
          </button>
          
          {isLogin && (
            <button
              onClick={() => setShowForgotPassword(true)}
              className="block w-full text-sm text-gray-500 hover:text-primary mt-2"
            >
              Forgot password?
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;