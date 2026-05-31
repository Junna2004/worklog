import React from 'react';
import { useNavigate } from 'react-router';
import './index.css'

export default function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/')}>
        🌍 <span>WanderLog</span>
      </div>
      {user && (
        <div className="navbar-user">
          <span className="user-email">{user.email}</span>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}