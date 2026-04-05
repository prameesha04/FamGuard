import React, { useState } from 'react';

const Health = () => {
  const [logs] = useState([
    { date: '2026-03-30', bp: '120/80', sugar: 95 },
    { date: '2026-03-29', bp: '125/82', sugar: 102 },
    { date: '2026-03-28', bp: '118/79', sugar: 90 },
  ]);

  const [reminders, setReminders] = useState([
    { id: 1, type: 'MEDICINE', message: 'Blood Pressure Pill', time: '10:00 AM' },
    { id: 2, type: 'APPOINTMENT', message: 'Dentist Checkup', time: 'Tomorrow 2:00 PM' }
  ]);
  
  const [newReminder, setNewReminder] = useState('');

  const addReminder = (e) => {
    e.preventDefault();
    if(!newReminder.trim()) return;
    setReminders([...reminders, { id: Date.now(), type: 'REMINDER', message: newReminder.trim(), time: 'Scheduled' }]);
    setNewReminder('');
  };

  const removeReminder = (id) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  return (
    <div className="page-container">
      <div className="space-y-6">
        <div className="section">
          <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Health & Wellness</h1>
          <p className="text-slate-400">Monitoring health vitals and medical schedules.</p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card h-fit">
            <h3 className="text-xl font-bold mb-6 text-primary flex items-center gap-3 uppercase tracking-tighter">
              <span className="w-1 h-6 bg-primary rounded-full"></span>
              Vital History
            </h3>
            <div className="overflow-x-auto rounded-xl border border-slate-700/50">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-800/50 text-slate-500 text-[10px] uppercase font-black tracking-[0.2em]">
                    <th className="py-4 px-6">Date</th>
                    <th className="py-4 px-6 text-center">BP</th>
                    <th className="py-4 px-6 text-right">Sugar</th>
                  </tr>
                </thead>
                <tbody>
                  {logs.map((log, i) => (
                    <tr key={i} className="border-b border-slate-800/30 hover:bg-slate-800/20 transition-colors group">
                      <td className="py-5 px-6 text-slate-300 text-sm font-medium">{log.date}</td>
                      <td className="py-5 px-6 text-center font-bold text-white group-hover:text-primary transition-colors">{log.bp}</td>
                      <td className="py-5 px-6 text-right font-bold text-secondary">{log.sugar} <span className="text-[10px] text-slate-500 font-normal ml-1">mg/dL</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[10px] text-slate-600 mt-4 italic text-center font-bold uppercase tracking-widest">Update vitals daily for accurate tracking</p>
          </div>

          <div className="card flex flex-col">
            <h3 className="text-xl font-bold mb-6 text-secondary flex items-center gap-3 uppercase tracking-tighter">
              <span className="w-1 h-6 bg-secondary rounded-full"></span>
              Medication Reminders
            </h3>
            <div className="space-y-3 mb-8 flex-1 overflow-y-auto pr-1">
              {reminders.map(r => (
                <div key={r.id} className="flex justify-between items-center p-5 bg-slate-800/20 rounded-2xl border border-slate-700/50 hover:bg-slate-800/40 transition-all group">
                  <div>
                    <div className="font-bold text-slate-100 group-hover:text-white transition-colors">{r.message}</div>
                    <div className="text-[10px] text-slate-500 mt-1 font-black tracking-widest">{r.type} • {r.time}</div>
                  </div>
                  <button onClick={() => removeReminder(r.id)} className="text-slate-600 hover:text-red-400 transition-colors p-2 text-xl">✕</button>
                </div>
              ))}
              {reminders.length === 0 && <div className="text-center py-10 text-slate-600 italic">All caught up!</div>}
            </div>
            
            <form onSubmit={addReminder} className="flex gap-3 bg-slate-900 p-4 rounded-2xl border border-slate-800/50 shadow-inner">
              <input 
                type="text" 
                className="input flex-1 border-none focus:ring-0 text-sm" 
                placeholder="Enter medicine name..." 
                value={newReminder}
                onChange={e=>setNewReminder(e.target.value)}
              />
              <button type="submit" className="button bg-secondary text-white hover:bg-teal-600 transition-all px-8 font-bold">ADD</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Health;
