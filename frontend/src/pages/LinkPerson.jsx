import React, { useState, useEffect } from 'react';
import api from '../api';

const LinkPerson = () => {
  const [email, setEmail] = useState('');
  const [sosPhone, setSosPhone] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [linkedUsers, setLinkedUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchLinkedUsers = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) return;
      const res = await api.get(`/family-links/family/linked/${userId}`);
      if (Array.isArray(res.data)) {
        setLinkedUsers(res.data);
      }
    } catch (err) {
      console.error("Fetch linked users error:", err);
    }
  };

  useEffect(() => {
    fetchLinkedUsers();
  }, []);

  const handleLink = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setStatusMsg('');

    try {
      const userId = localStorage.getItem('userId');
      if (!userId) throw new Error("Not logged in");
      
      await api.post('/family-links/connect', {
        userId: userId,
        email: email.trim(),
        phoneNumber: sosPhone.trim()
      });
      
      setStatusMsg('Successfully linked user!');
      setEmail('');
      setSosPhone('');
      fetchLinkedUsers();
    } catch (err) {
      const msg = err.response?.data?.message || 'User not found or already linked.';
      setStatusMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  const [showModal, setShowModal] = useState(false);
  const [targetUserId, setTargetUserId] = useState(null);
  const [newPhone, setNewPhone] = useState('');
  const [modalMsg, setModalMsg] = useState('');

  const handleAddPhone = async () => {
    if (newPhone.length !== 10) {
      setModalMsg('Phone number must be 10 digits.');
      return;
    }

    try {
      await api.post('/user/add-phone', {
        userId: targetUserId.toString(),
        phoneNumber: newPhone
      });
      alert("Phone saved successfully");
      setShowModal(false);
      setNewPhone('');
      fetchLinkedUsers();
    } catch (err) {
      console.error(err);
      setModalMsg('Error saving phone number.');
    }
  };

  return (
    <div className="page-container">
      <div className="space-y-6 max-w-4xl mx-auto">
        {/* Modal Popup for adding phone to existing members */}
        {showModal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="card p-8 w-full max-w-md shadow-2xl border-primary/20">
              <h3 className="text-2xl font-bold mb-6 text-white">Add Phone Number</h3>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter 10-digit number..." 
                  maxLength={10}
                  className="input w-full"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value.replace(/\D/g, ''))}
                />
                {modalMsg && <p className="text-red-400 text-sm">{modalMsg}</p>}
                <div className="flex gap-4">
                  <button onClick={handleAddPhone} className="button bg-primary text-white flex-1">Save</button>
                  <button onClick={() => setShowModal(false)} className="button bg-slate-800 text-slate-300 flex-1">Cancel</button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="section text-center max-w-lg mx-auto">
          <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Link Family Member</h1>
          <p className="text-slate-400 mt-2">Connect with your loved ones to start real-time tracking.</p>
        </div>

        <div className="card w-full max-w-md mx-auto relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl"></div>
          <form onSubmit={handleLink} className="space-y-6 relative z-10">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">Member Email Address</label>
              <input 
                type="email" 
                className="input" 
                placeholder="e.g. child@email.com" 
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 px-1">SOS Phone Number (Optional)</label>
              <input 
                type="text" 
                className="input" 
                placeholder="e.g. 9876543210" 
                value={sosPhone}
                onChange={e => setSosPhone(e.target.value.replace(/\D/g, ''))}
              />
              <p className="text-[10px] text-slate-600 mt-2 italic px-1 font-medium">Used for emergency alerts.</p>
            </div>

            <button 
              type="submit" 
              className={`w-full button ${loading ? 'bg-slate-700' : 'bg-primary'} text-white shadow-lg shadow-primary/20 uppercase font-black tracking-widest`}
              disabled={loading}
            >
              {loading ? 'LINKING...' : 'LINK MEMBER'}
            </button>
            {statusMsg && (
              <p className={`text-center text-sm font-bold mt-4 ${statusMsg.includes('Success') ? 'text-secondary' : 'text-red-400'}`}>
                {statusMsg}
              </p>
            )}
          </form>
        </div>

        <div className="mt-12">
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary text-sm">✓</span>
            Current Family Circle
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            {linkedUsers.length === 0 ? (
              <div className="col-span-full card border-dashed border-slate-800 text-center py-12 text-slate-500 bg-transparent">
                No family members linked yet.
              </div>
            ) : (
              linkedUsers.map(link => {
                const member = link;
                const isMe = member.id.toString() === localStorage.getItem('userId');
                if (isMe) return null; // Don't show self in the linked list

                return (
                  <div key={link.id} className="card border-slate-800/50 hover:border-secondary/30 transition-all group">
                    <div className="flex justify-between items-start">
                      <div className="flex gap-4 items-center">
                        <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-xl font-bold text-slate-400 group-hover:bg-secondary/10 group-hover:text-secondary transition-colors">
                          {member.name?.charAt(0) || '?'}
                        </div>
                        <div>
                          <h4 className="font-bold text-white group-hover:text-secondary transition-colors">{member.name}</h4>
                          <p className="text-xs text-slate-500 font-medium">{member.email}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        {member.phoneNumber ? (
                          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-1 rounded font-bold uppercase tracking-widest">{member.phoneNumber}</span>
                        ) : (
                          <button 
                            onClick={() => { setTargetUserId(member.id); setShowModal(true); }}
                            className="text-[10px] text-secondary hover:underline font-bold uppercase tracking-widest"
                          >
                            + ADD PHONE
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LinkPerson;
