import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { MOCK_USERS } from "./data/mockUsers.js";

// Key for the user list
const USERS_STORAGE_KEY = 'myAppUsers';
// Key for the *current* user
const CURRENT_USER_STORAGE_KEY = 'myAppCurrentUser';

function App() {
  
  // Load user list from localStorage
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem(USERS_STORAGE_KEY);
    if (savedUsers) {
      return JSON.parse(savedUsers);
    } else {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(MOCK_USERS));
      return MOCK_USERS;
    }
  });
  
  // --- 1. UPDATE ---
  // When the app loads, check localStorage for a logged-in user
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem(CURRENT_USER_STORAGE_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (email, password) => {
    const user = users.find(
      (u) => u.email === email && u.password === password
    );
    if (user) {
      setCurrentUser(user);
      // --- 2. UPDATE ---
      // Save the logged-in user to localStorage
      localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
      return true;
    } else {
      return false;
    }
  };
  
  const handleSignUp = (email, password) => {
    const userExists = users.find((u) => u.email === email);
    if (userExists) return false;

    const newUser = {
      id: Date.now(), 
      email: email,
      password: password,
      name: email.split('@')[0]
    };

    const newUsersList = [...users, newUser];
    setUsers(newUsersList);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(newUsersList));
    
    setCurrentUser(newUser);
    // --- 3. UPDATE ---
    // Also save the new user as the logged-in user
    localStorage.setItem(CURRENT_USER_STORAGE_KEY, JSON.stringify(newUser));
    return true;
  };

  const handleLogout = () => {
    setCurrentUser(null);
    // --- 4. UPDATE ---
    // Remove the user from localStorage on logout
    localStorage.removeItem(CURRENT_USER_STORAGE_KEY);
  };

  const isLoggedIn = !!currentUser;

  return (
    <Router>
      <Routes>
        <Route 
          path="/signup"
          element={<SignUpPage onSignUp={handleSignUp} />}
        />
        <Route 
          path="/login" 
          element={<LoginPage onLogin={handleLogin} />} 
        />
        <Route 
          path="/" 
          element={
            <ProtectedRoute isLoggedIn={isLoggedIn}>
              <Dashboard onLogout={handleLogout} user={currentUser} />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;