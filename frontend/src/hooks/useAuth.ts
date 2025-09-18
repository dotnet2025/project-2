import { useState, useEffect } from 'react';

/**
 * A custom hook to manage authentication state.
 * In a real-world application, this would be more complex, likely
 * using React Context to provide auth state and functions globally.
 */
export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsAuth(!!token);
  }, []);

  return isAuth;
};
