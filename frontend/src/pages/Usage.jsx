import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', usage: 120 },
  { name: 'Tue', usage: 150 },
  { name: 'Wed', usage: 100 },
  { name: 'Thu', usage: 180 },
  { name: 'Fri', usage: 140 },
  { name: 'Sat', usage: 200 },
  { name: 'Sun', usage: 160 },
];

const Usage = () => {
  return (
    <div className="page-container">
      <div className="space-y-6">
        <div className="section">
          <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Application Usage</h1>
          <p className="text-slate-400">Digital footprint monitoring across all devices.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Usage Chart */}
          <div className="card h-[450px] flex flex-col">
            <h3 className="text-xl font-bold mb-6 text-slate-200 uppercase tracking-tighter">Usage Trends</h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#64748b" tick={{fontSize: 10}} />
                  <YAxis stroke="#64748b" tick={{fontSize: 10}} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: 'none', borderRadius: '12px' }} />
                  <Area type="monotone" dataKey="usage" stroke="#a855f7" fillOpacity={1} fill="url(#colorUsage)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] text-slate-600 mt-4 text-center font-bold tracking-widest uppercase">Syncing with Google Digital Wellbeing...</p>
          </div>

          {/* Device List */}
          <div className="card flex flex-col h-[450px]">
            <h3 className="text-xl font-bold mb-6 text-slate-200 uppercase tracking-tighter">Device Distribution</h3>
            <div className="space-y-4 overflow-y-auto pr-2">
              {[
                { dev: "Primary Phone", time: "4h 20m", usage: 75, color: "bg-primary" },
                { dev: "Home Tablet", time: "2h 45m", usage: 45, color: "bg-secondary" },
                { dev: "Work Laptop", time: "1h 15m", usage: 20, color: "bg-teal-500" }
              ].map((d, i) => (
                <div key={i} className="p-5 bg-slate-800/40 rounded-2xl border border-slate-700/50 hover:bg-slate-800/60 transition-all">
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-bold text-slate-200">{d.dev}</span>
                    <span className="text-xs font-black text-slate-400 opacity-80">{d.time}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-700/50 rounded-full overflow-hidden border border-slate-800 shadow-inner">
                    <div className={`h-full ${d.color} transition-all duration-1000 shadow-[0_0_10px_rgba(168,85,247,0.3)]`} style={{ width: `${d.usage}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 p-4 bg-slate-900 shadow-xl rounded-2xl border border-slate-800 flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center font-black text-secondary">?</div>
               <div className="flex-1">
                  <p className="text-xs font-bold text-white">Daily Limit Control</p>
                  <p className="text-[10px] text-slate-500">Configure screen time locks for connected family members.</p>
               </div>
               <button className="button py-1.5 px-4 bg-secondary/20 text-secondary border border-secondary/30 text-[10px] font-black uppercase">Settings</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Usage;
