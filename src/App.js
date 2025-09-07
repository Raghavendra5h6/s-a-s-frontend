import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('login'); // 'login', 'register', 'dashboard'
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check authentication status on app load
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/auth/me', {
        withCredentials: true
      });

      if (response.data.success && response.data.authenticated) {
        setUser(response.data.user);
        setCurrentView('dashboard');
      } else {
        setCurrentView('login');
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setCurrentView('login');
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('login');
  };

  const handleSwitchToRegister = () => {
    setCurrentView('register');
  };

  const handleSwitchToLogin = () => {
    setCurrentView('login');
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="App">
      <div className="app-header">
        <h1>🔐 Simple Authentication System</h1>
        <p>React.js + Node.js + SQLite</p>
      </div>

      <div className="app-content">
        {currentView === 'login' && (
          <Login 
            onLoginSuccess={handleLoginSuccess}
            onSwitchToRegister={handleSwitchToRegister}
          />
        )}
        
        {currentView === 'register' && (
          <Register 
            onRegisterSuccess={handleLoginSuccess}
            onSwitchToLogin={handleSwitchToLogin}
          />
        )}
        
        {currentView === 'dashboard' && (
          <Dashboard 
            user={user}
            onLogout={handleLogout}
          />
        )}
      </div>

      <div className="app-footer">
        <p>Built with ❤️ using React.js, Node.js, Express, and SQLite</p>
      </div>
    </div>
  );
}

export default App;