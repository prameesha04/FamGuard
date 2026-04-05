import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;

  // Logout Function: Clears all session data and redirects to login
  const handleLogout = () => {
    localStorage.removeItem('userId');
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
    // Force a full clean redirect to Login
    window.location.href = '/login';
  };

  const links = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Link Member', path: '/link' },
    { name: 'Family Map', path: '/map' },
    { name: 'Chat', path: '/chat' },
    { name: 'App Usage', path: '/app-usage' },
    { name: 'Health', path: '/health' },
    { name: 'Live Demo', path: '/live-demo' },
  ];

  return (
    <nav className="navbar border-b border-slate-800/10 shadow-[0_2px_40px_rgba(0,0,0,0.1)] backdrop-blur-md">
      <div className="flex w-full max-w-[1200px] mx-auto justify-between items-center px-4">
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="transition-transform hover:scale-105 active:scale-95">
            <img src="/src/assets/famguard-logo.png" className="app-logo h-[45px] w-auto drop-shadow-[0_0_10px_rgba(168,85,247,0.2)]" alt="FamGuard+ Logo" />
          </Link>
        </div>
        
        <div className="hidden lg:flex gap-1 items-center">
          {links.map(l => (
            <Link 
              key={l.name} 
              to={l.path}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                path === l.path 
                ? 'bg-secondary/10 text-secondary border border-secondary/20 shadow-[0_0_20px_rgba(45,212,191,0.1)]' 
                : 'text-slate-500 hover:text-slate-200 hover:bg-slate-800/40 border border-transparent'
              }`}
            >
              {l.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Link to="/sos" className="button bg-red-600 text-white shadow-[0_0_30px_rgba(220,38,38,0.3)] hover:bg-red-500 animate-pulse hover:animate-none px-8 py-2.5 text-xs font-black tracking-widest">
            SOS
          </Link>
          
          <button 
            onClick={handleLogout}
            className="hidden md:flex items-center gap-2 px-4 py-2 text-[10px] font-black text-slate-500 hover:text-red-400 uppercase tracking-widest transition-colors border border-transparent hover:border-red-400/20 rounded-xl"
          >
            Logout
          </button>

          <div className="hidden md:flex w-10 h-10 rounded-full bg-slate-900 items-center justify-center border border-slate-800 shadow-inner group cursor-default">
            <span className="text-xs font-black text-slate-500">U</span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
