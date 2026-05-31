import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router';
import Navbar from './components/Navbar';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import CountryDetail from './components/CountryDetail';

const App=() =>{
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('wl_user') || 'null'));
  const [bucketList, setBucketList] = useState(() => JSON.parse(localStorage.getItem('wl_bucket') || '[]'));
  const [visitedList, setVisitedList] = useState(() => JSON.parse(localStorage.getItem('wl_visited') || '[]'));

  useEffect(() => {
    localStorage.setItem('wl_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('wl_bucket', JSON.stringify(bucketList));
  }, [bucketList]);

  useEffect(() => {
    localStorage.setItem('wl_visited', JSON.stringify(visitedList));
  }, [visitedList]);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => {
    setUser(null);
    setBucketList([]);
    setVisitedList([]);
  };

  const toggleBucketList = (code) => {
    setBucketList(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]);
  };

  const toggleVisitedList = (code) => {
    setVisitedList(prev => prev.includes(code) ? prev.filter(c => c !== code) : [...prev, code]);
  };

  // Protected Route Strategy Wrapper
  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/auth" replace />;
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/auth" element={user ? <Navigate to="/" replace /> : <Auth onLoginSuccess={handleLogin} />} />
        <Route path="/" element={<ProtectedRoute><Dashboard bucketList={bucketList} visitedList={visitedList} toggleBucketList={toggleBucketList} toggleVisitedList={toggleVisitedList} /></ProtectedRoute>} />
        <Route path="/country/:code" element={<ProtectedRoute><CountryDetail bucketList={bucketList} visitedList={visitedList} toggleBucketList={toggleBucketList} toggleVisitedList={toggleVisitedList} /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}
export default App