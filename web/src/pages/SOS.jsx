import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

const SOS = () => {
  const [countdown, setCountdown] = useState(null);
  const [sent, setSent] = useState(false);
  const navigate = useNavigate();

  const handleSOSClick = () => {
    if (countdown !== null) return;
    let timer = 3;
    setCountdown(timer);
    const interval = setInterval(() => {
      timer -= 1;
      setCountdown(timer);
      if (timer <= 0) {
        clearInterval(interval);
        triggerEmergency();
      }
    }, 1000);
  };

  const cancelSOS = () => {
    setCountdown(null);
  };

  const triggerEmergency = async () => {
    setSent(true);
    
    try {
      const userId = localStorage.getItem('userId');
      if (userId) {
        const res = await api.get(`/family-links/family/linked/${userId}`);
        const linkedUsers = res.data;
        
        // Filter users with phone number
        const contactWithPhone = linkedUsers.find(u => u.linkedUser?.phoneNumber && u.linkedUser?.phoneNumber.trim() !== "");
        
        if (contactWithPhone) {
          const phone = contactWithPhone.linkedUser.phoneNumber;
          console.log(`Calling family member: ${contactWithPhone.linkedUser.name} (${phone})...`);
          window.location.href = `tel:${phone}`;
        } else {
          console.log("No family member with a phone number found. Calling emergency services (911)...");
          window.location.href = `tel:911`;
        }
      }
    } catch (e) {
      console.error(e);
      window.location.href = `tel:911`;
    }

    setTimeout(() => {
      navigate('/dashboard');
    }, 5000);
  };

  return (
    <div className="page-container">
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="section text-center max-w-xl">
          <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Emergency Center</h1>
          <p className="text-slate-400 mt-2">Activate the SOS alert to notify all linked family members and emergency services immediately.</p>
        </div>

        <div className="card w-full max-w-lg mt-8 p-12 text-center flex flex-col items-center min-h-[400px] justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl"></div>
          
          {sent ? (
            <div className="animate-in zoom-in duration-300 relative z-10">
              <div className="w-24 h-24 bg-red-600 rounded-full mx-auto mb-6 flex items-center justify-center animate-ping">
                <span className="text-white font-black text-2xl">!</span>
              </div>
              <h2 className="text-2xl font-bold text-red-500 mb-2 uppercase tracking-tighter">SOS Alert Active</h2>
              <p className="text-slate-400 mb-8 font-medium">Broadcasting your location to your family circle. Help is on the way.</p>
              <div className="flex justify-center">
                <div className="px-4 py-2 bg-slate-900 rounded-full border border-slate-800">
                  <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest animate-pulse">Redirecting to Dashboard...</p>
                </div>
              </div>
            </div>
          ) : countdown !== null ? (
            <div className="animate-in fade-in zoom-in duration-300 relative z-10">
              <div className="text-8xl font-black text-red-500 mb-8 drop-shadow-[0_0_30px_rgba(239,68,68,0.4)]">
                {countdown}
              </div>
              <p className="text-slate-300 mb-8 font-bold text-lg uppercase tracking-widest">Broadcasting in {countdown}s...</p>
              <button 
                onClick={cancelSOS}
                className="button bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700 px-10 uppercase text-xs font-black tracking-widest shadow-xl"
              >
                Abort Emergency
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center relative z-10">
              <div className="w-56 h-56 rounded-full bg-red-600/10 flex items-center justify-center mb-8 border border-red-600/20 shadow-[inset_0_0_40px_rgba(220,38,38,0.05)]">
                 <button 
                   onClick={handleSOSClick}
                   className="w-44 h-44 rounded-full bg-red-600 text-white font-black text-5xl shadow-[0_0_60px_rgba(220,38,38,0.6)] hover:scale-105 active:scale-95 transition-all animate-pulse border-4 border-red-500 flex items-center justify-center"
                 >
                   SOS
                 </button>
              </div>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em]">Press once to activate</p>
            </div>
          )}
        </div>

        {!sent && (
          <div className="mt-8 grid md:grid-cols-2 gap-4 w-full max-w-lg">
            <button className="button bg-slate-800/50 text-slate-400 border border-slate-700 text-sm hover:text-white uppercase font-black tracking-widest px-1">Call Local Police</button>
            <button className="button bg-slate-800/50 text-slate-400 border border-slate-700 text-sm hover:text-white uppercase font-black tracking-widest px-1">Call Ambulance</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SOS;
