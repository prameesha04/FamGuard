import React, { useState, useEffect, useRef } from 'react';
import api from '../api';

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);
  const currentUserId = localStorage.getItem('userId');

  const fetchMessages = async () => {
    try {
      if (!currentUserId) return;
      const res = await api.get(`/chat/group/${currentUserId}`);
      if (Array.isArray(res.data)) {
        setMessages(res.data.map(m => ({
          id: m.id,
          senderId: m.sender?.id?.toString(),
          senderName: m.sender?.name || 'Unknown',
          text: m.message,
          time: new Date(m.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})
        })));
      }
    } catch (err) {
      console.error("Chat fetch error:", err);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if(!input.trim() || loading) return;
    
    setLoading(true);
    try {
      if (!currentUserId) {
        alert("Session expired. Please log in.");
        return;
      }
      
      await api.post('/chat/send', {
        senderId: currentUserId,
        message: input.trim()
      });
      setInput('');
      fetchMessages();
    } catch (err) {
      console.error("Chat send error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="space-y-6">
        <div className="section">
          <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Family Circle</h1>
          <p className="text-slate-400">Secure messaging within your linked family.</p>
        </div>

        <div className="card flex flex-col p-0 overflow-hidden relative border-slate-800 shadow-2xl bg-slate-900/40">
          <div className="chat-body">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-slate-500 italic font-medium">
                No messages yet. Start a conversation!
              </div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={msg.id || index}
                  className={msg.senderId === currentUserId?.toString() ? "message-row right" : "message-row left"}
                >
                  <div className="message-bubble shadow-lg">
                    {msg.senderId !== currentUserId?.toString() && (
                      <div className="text-[10px] font-black text-secondary mb-1 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse"></span>
                        {msg.senderName}
                      </div>
                    )}
                    <div className="message-text leading-relaxed">{msg.text}</div>
                    <div className="message-time font-bold tracking-tight">{msg.time}</div>
                  </div>
                </div>
              ))
            )}
            <div ref={chatEndRef}></div>
          </div>
          
          <form onSubmit={handleSend} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-3">
            <input 
              type="text" 
              className="input flex-1 bg-slate-950 border-slate-800 focus:border-primary transition-all px-6 py-4 text-sm" 
              placeholder="Type a message..." 
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
            />
            <button 
              type="submit" 
              className="button bg-primary text-white hover:opacity-90 px-10 transition-all font-black tracking-widest uppercase text-xs shadow-lg shadow-primary/20" 
              disabled={loading}
            >
              {loading ? '...' : 'Send'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Chat;
