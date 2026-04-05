import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import LinkPerson from './pages/LinkPerson';
import MapView from './pages/MapView';
import Chat from './pages/Chat';
import Usage from './pages/Usage';
import Health from './pages/Health';
import SOS from './pages/SOS';
import LiveLocationDemo from './pages/LiveLocationDemo';
import ProtectedRoute from './components/ProtectedRoute';

function AppContent() {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  useEffect(() => {
    // Web directory might handle specific background listeners
    if (isLoggedIn) {
      console.log("FamGuard Web Background Sync Active");
    }
  }, [isLoggedIn]);

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-slate-950 font-sans selection:bg-primary/30 text-slate-300">
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px] pointer-events-none opacity-50"></div>

      {!isLandingPage && <Navbar />}

      <main className={`${!isLandingPage ? 'main-content' : ''} z-10 w-full relative`}>
        <Routes>
          {/* Landing page: Default entry */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Public Auth Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Internal Routes */}
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/link" element={<ProtectedRoute><LinkPerson /></ProtectedRoute>} />
          <Route path="/map" element={<ProtectedRoute><MapView /></ProtectedRoute>} />
          <Route path="/live-demo" element={<ProtectedRoute><LiveLocationDemo /></ProtectedRoute>} />
          <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
          <Route path="/app-usage" element={<ProtectedRoute><Usage /></ProtectedRoute>} />
          <Route path="/health" element={<ProtectedRoute><Health /></ProtectedRoute>} />
          <Route path="/sos" element={<ProtectedRoute><SOS /></ProtectedRoute>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
