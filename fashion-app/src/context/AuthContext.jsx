import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('fashionUser');
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const login = (email) => {
    localStorage.setItem('fashionUser', JSON.stringify({ email }));
    setUser({ email });
  };

  const logout = () => {
    localStorage.removeItem('fashionUser');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
