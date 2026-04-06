import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const Login = ({ initialMode = true }) => {
  const [isLogin, setIsLogin] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('PARENT');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        const res = await api.post('/auth/login', { email, password });
        localStorage.setItem('user', JSON.stringify(res.data));
        localStorage.setItem('userId', res.data.id);
        localStorage.setItem('isLoggedIn', 'true');
        navigate('/dashboard');
      } else {
        await api.post('/auth/register', { name, email, password, role });
        alert('Registration Successful! Please login to continue.');
        navigate('/login');
        setIsLogin(true);
      }
    } catch (err) {
      console.error(err);
      alert('Authentication Failed. Please check your credentials.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="card w-full max-w-md relative overflow-hidden p-10 border-primary/10">
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
        
        <div className="flex flex-col items-center mb-8">
          <img src="/src/assets/famguard-logo.png" className="auth-logo h-[120px]" alt="FamGuard+ Logo" />
          <h2 className="text-3xl font-bold text-center text-white mt-4 uppercase tracking-tighter">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-sm text-slate-400 mt-1">{isLogin ? 'Log in to your safety portal' : 'Join the FamGuard+ network'}</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          {!isLogin && (
            <>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Full Name</label>
                <input 
                  type="text" 
                  className="input" 
                  placeholder="Enter your name" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Register as</label>
                <select 
                  className="input cursor-pointer"
                  value={role}
                  onChange={e => setRole(e.target.value)}
                  required
                >
                  <option value="PARENT">Parent</option>
                  <option value="CHILD">Child</option>
                </select>
              </div>
            </>
          )}
          
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Email Address</label>
            <input 
              type="email" 
              className="input" 
              placeholder="e.g. parent@famguard.com" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Password</label>
            <input 
              type="password" 
              className="input" 
              placeholder="••••••••" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="w-full button bg-primary text-white hover:bg-purple-600 shadow-xl shadow-primary/20 mt-4 uppercase font-black tracking-widest px-10">
            {isLogin ? 'LOG IN' : 'REGISTER'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-700/50 text-center relative z-10">
          <p className="text-sm text-slate-400">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="ml-2 font-bold text-secondary hover:text-teal-400 transition-colors"
            >
              {isLogin ? 'Register Now' : 'Login Here'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
export default Login;
