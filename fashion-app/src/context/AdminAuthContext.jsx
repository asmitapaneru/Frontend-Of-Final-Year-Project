// src/context/AdminAuthContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState(false);

  const adminLogin = (password) => {
    const correctPassword = 'admin123'; // Replace with env variable or Firebase role later
    if (password === correctPassword) {
      setIsAdmin(true);
      return true;
    } else {
      return false;
    }
  };

  const adminLogout = () => setIsAdmin(false);

  return (
    <AdminAuthContext.Provider value={{ isAdmin, adminLogin, adminLogout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => useContext(AdminAuthContext);
