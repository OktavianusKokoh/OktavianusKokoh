import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockUsers } from '../data/mock';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage
    const storedUser = localStorage.getItem('instagram_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    // Mock login - in real app this would call an API
    const foundUser = mockUsers.find(u => u.username === username);
    if (foundUser && password === 'password') {
      setUser(foundUser);
      localStorage.setItem('instagram_user', JSON.stringify(foundUser));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('instagram_user');
  };

  const signup = (userData) => {
    // Mock signup - in real app this would call an API
    const newUser = {
      id: mockUsers.length + 1,
      ...userData,
      followers: 0,
      following: 0,
      posts: 0,
      verified: false,
      isPrivate: false,
      profilePicture: "https://images.unsplash.com/photo-1656313826909-1f89d1702a81?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMHBlb3BsZSUyMGRpdmVyc2V8ZW58MHx8fHwxNzU1NjQ2MTMzfDA&ixlib=rb-4.1.0&q=85"
    };
    
    mockUsers.push(newUser);
    setUser(newUser);
    localStorage.setItem('instagram_user', JSON.stringify(newUser));
    return { success: true };
  };

  const value = {
    user,
    login,
    logout,
    signup,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};