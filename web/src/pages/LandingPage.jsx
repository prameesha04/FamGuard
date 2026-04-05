import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="landing-container">
      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-500/10 blur-[150px] pointer-events-none"></div>

      <div className="z-10 max-w-[800px] px-4 animate-in fade-in zoom-in duration-700">
        <img 
          src="/src/assets/famguard-logo.png" 
          className="h-[80px] w-auto mx-auto mb-12 drop-shadow-[0_0_20px_rgba(124,58,237,0.3)]" 
          alt="FamGuard+ Logo" 
        />
        
        <h1 className="text-6xl md:text-8xl font-black mb-4 tracking-tighter text-white uppercase">
          FamGuard<span className="text-secondary">+</span>
        </h1>
        
        <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-8 uppercase tracking-[0.2em] opacity-90">
          Stay Connected. Stay Safe.
        </h2>
        
        <p className="text-lg md:text-xl text-slate-300 mb-12 leading-relaxed max-w-[600px] mx-auto font-medium">
          A smart family safety platform with live location tracking, 
          emergency SOS, and real-time communication.
        </p>

        <button 
          onClick={() => setShowModal(true)}
          className="get-started-btn group"
        >
          Get Started
          <span className="ml-3 group-hover:translate-x-1 transition-transform inline-block">→</span>
        </button>
      </div>

      {/* Get Started Modal */}
      {showModal && (
        <div className="modal-overlay animate-in fade-in duration-300 px-4">
          <div className="card max-w-[400px] w-full p-8 text-center animate-in zoom-in duration-300 border-primary/20 bg-slate-900/90 backdrop-blur-2xl">
            <h3 className="text-2xl font-bold mb-6 text-white text-center">Welcome aboard!</h3>
            <p className="text-slate-400 mb-8 text-lg">Do you already have an account?</p>
            
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => navigate('/login')}
                className="button bg-primary text-white py-4 text-lg font-black tracking-widest hover:bg-primary/90 transition-all shadow-xl shadow-primary/20"
              >
                YES, LOGIN
              </button>
              <button 
                onClick={() => navigate('/register')}
                className="button border border-slate-700 text-slate-300 py-4 text-lg font-bold hover:bg-slate-800 transition-all"
              >
                NO, REGISTER
              </button>
              <button 
                onClick={() => setShowModal(false)}
                className="mt-4 text-slate-500 hover:text-white transition-colors text-sm font-bold uppercase tracking-widest"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer info */}
      <div className="absolute bottom-8 left-0 w-full text-center text-slate-600 text-[10px] font-black uppercase tracking-[0.3em] font-sans">
        © 2026 FamGuard Safety Systems • Trusted by 10k+ Families
      </div>
    </div>
  );
};

export default LandingPage;
