export const getFirebaseErrorMessage = (errorCode) => {
    const errors = {
      'auth/invalid-email': 'Invalid email address format.',
      'auth/user-disabled': 'This account has been disabled.',
      'auth/user-not-found': 'No account found with this email.',
      'auth/wrong-password': 'Incorrect password. Please try again.',
      'auth/email-already-in-use': 'An account already exists with this email.',
      'auth/weak-password': 'Password should be at least 6 characters.',
      'auth/too-many-requests': 'Too many attempts. Please try again later.',
      'auth/network-request-failed': 'Network error. Check your connection.',
      'auth/popup-closed-by-user': 'Google sign-in was cancelled.',
      'auth/popup-blocked': 'Popup blocked. Allow popups for this site.',
      'auth/unauthorized-domain': 'This domain is not authorized for Firebase.',
    };
    
    return errors[errorCode] || 'Something went wrong. Please try again.';
  };