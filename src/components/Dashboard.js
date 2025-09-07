import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Dashboard = ({ user, onLogout }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    setError('');

    try {
      await axios.post('http://localhost:5000/api/auth/logout', {}, {
        withCredentials: true
      });
      onLogout();
    } catch (err) {
      setError('Logout failed');
      // Even if logout fails on server, clear local state
      onLogout();
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteLoading(true);
    setError('');

    try {
      await axios.delete('http://localhost:5000/api/auth/delete-account', {
        withCredentials: true
      });
      // Account deleted successfully, redirect to login
      onLogout();
    } catch (err) {
      setError('Failed to delete account. Please try again.');
      setShowDeleteConfirm(false);
    } finally {
      setDeleteLoading(false);
    }
  };

  const confirmDelete = () => {
    setShowDeleteConfirm(true);
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <header className="dashboard-header">
          <h1>Dashboard</h1>
          <button 
            onClick={handleLogout} 
            disabled={loading}
            className="logout-button"
          >
            {loading ? 'Logging out...' : 'Logout'}
          </button>
        </header>

        <div className="dashboard-body">
          <div className="welcome-section">
            <h2>Welcome, {user?.email}!</h2>
            <p>You have successfully logged into your account.</p>
          </div>

          <div className="user-info">
            <h3>Account Information</h3>
            <div className="info-item">
              <strong>Email:</strong> {user?.email}
            </div>
            <div className="info-item">
              <strong>User ID:</strong> {user?.id}
            </div>
            <div className="info-item">
              <strong>Status:</strong> <span className="status-active">Active</span>
            </div>
            <div className="account-actions">
              <button 
                onClick={confirmDelete}
                className="delete-account-button"
                disabled={deleteLoading}
              >
                🗑️ Delete Account
              </button>
            </div>
          </div>

          <div className="features-section">
            <h3>Available Features</h3>
            <div className="features-grid">
              <div className="feature-card">
                <h4>🔐 Secure Authentication</h4>
                <p>Your password is securely hashed and stored</p>
              </div>
              <div className="feature-card">
                <h4>🍪 Session Management</h4>
                <p>Stay logged in with secure session cookies</p>
              </div>
              <div className="feature-card">
                <h4>📊 User Dashboard</h4>
                <p>Access your personalized dashboard</p>
              </div>
              <div className="feature-card">
                <h4>🚪 Easy Logout</h4>
                <p>Secure logout with session cleanup</p>
              </div>
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>⚠️ Delete Account</h3>
            <p>Are you sure you want to delete your account?</p>
            <p className="warning-text">
              <strong>This action cannot be undone.</strong> All your data will be permanently removed.
            </p>
            <div className="modal-actions">
              <button 
                onClick={cancelDelete}
                className="cancel-button"
                disabled={deleteLoading}
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteAccount}
                className="confirm-delete-button"
                disabled={deleteLoading}
              >
                {deleteLoading ? 'Deleting...' : 'Yes, Delete Account'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;