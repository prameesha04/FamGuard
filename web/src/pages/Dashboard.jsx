import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';
import api from '../api';

const StatCard = ({ title, value, subtitle, borderClass }) => (
  <div className={`card ${borderClass} border-l-4`}>
    <div className="text-slate-400 text-sm font-medium mb-1 uppercase tracking-wider">{title}</div>
    <div className="text-3xl font-bold text-white">{value}</div>
    <div className="text-xs text-slate-500 mt-2">{subtitle}</div>
  </div>
);

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [family, setFamily] = useState([]);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('user');
      const userId = localStorage.getItem('userId');
      if (stored && userId) {
        const u = JSON.parse(stored);
        setUser(u);
        fetchDashboardData(userId);
        const interval = setInterval(() => fetchDashboardData(userId), 5000);
        return () => clearInterval(interval);
      }
    } catch (e) {
      console.error("Dashboard init error", e);
    }
  }, []);

  const fetchDashboardData = async (userId) => {
    try {
      const famRes = await api.get(`/family-links/family/linked/${userId}`);
      setFamily(famRes.data);

      const activityRes = await api.get(`/alert/activity/${userId}`);
      setActivities(activityRes.data);
    } catch (err) {
      console.error("Failed to fetch dashboard data", err);
    }
  };

  const usageData = [
    { name: 'Mon', usage: 120 },
    { name: 'Tue', usage: 80 },
    { name: 'Wed', usage: 150 },
    { name: 'Thu', usage: 90 },
    { name: 'Fri', usage: 200 },
    { name: 'Sat', usage: 250 },
    { name: 'Sun', usage: 180 },
  ];

  return (
    <div className="page-container">
      <div className="space-y-6">
        {/* Header Section */}
        <div className="section flex flex-wrap gap-4 items-end">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Dashboard Overview</h1>
            <p className="text-slate-400 mt-1">Real-time safety status for {user?.name || 'User'}.</p>
          </div>
          <Link to="/sos" className="button bg-red-600 text-white shadow-lg shadow-red-500/20 hover:bg-red-500 animate-pulse uppercase font-black tracking-widest text-xs px-10">
            EMERGENCY SOS
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Active Members" value={family.length + 1} subtitle="Devices connected" borderClass="border-l-primary" />
          <StatCard title="Recent Alerts" value={activities.length} subtitle="Last 24 hours" borderClass="border-l-secondary" />
          <StatCard title="Safety Status" value="Secure" subtitle="Geofence active" borderClass="border-l-teal-500" />
          <StatCard title="Sync Status" value="Online" subtitle="Vitals monitoring" borderClass="border-l-blue-400" />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Family List */}
          <div className="card flex flex-col h-[400px]">
            <h3 className="text-xl font-bold mb-6 text-slate-200 border-b border-slate-800 pb-4 uppercase tracking-tighter">Family Members</h3>
            <div className="space-y-3 overflow-y-auto pr-2">
              <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-700/50 flex justify-between items-center group hover:bg-secondary/5 transition-all">
                <div>
                  <div className="font-bold text-white group-hover:text-secondary transition-colors">{user?.name || 'You'} (Admin)</div>
                  <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{user?.role || 'Parent'}</div>
                </div>
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
              </div>
              {family.map((m, idx) => (
                <div key={idx} className="p-3 bg-slate-800/40 rounded-xl border border-slate-700/50 flex justify-between items-center group hover:bg-secondary/5 transition-all">
                  <div>
                    <div className="font-bold text-white group-hover:text-secondary transition-colors">{m.name}</div>
                    <div className="text-[10px] text-slate-500 uppercase font-black tracking-widest">{m.role || 'Member'}</div>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                </div>
              ))}
              {family.length === 0 && <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest text-center py-8">No linked members found.</p>}
            </div>
          </div>

          {/* Chart */}
          <div className="card lg:col-span-1 flex flex-col h-[400px]">
            <h3 className="text-xl font-bold mb-6 text-slate-200 border-b border-slate-800 pb-4 uppercase tracking-tighter">Weekly Usage</h3>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={usageData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
          </div>

          {/* Recent Activity */}
          <div className="card flex flex-col h-[400px]">
            <h3 className="text-xl font-bold mb-6 text-slate-200 border-b border-slate-800 pb-4 uppercase tracking-tighter flex items-center justify-between">
              <span>Live Activity</span>
              <Link to="/live-demo" className="text-[10px] font-black text-secondary hover:underline tracking-widest uppercase italic">Live Demo</Link>
            </h3>
            <div className="space-y-4 overflow-y-auto pr-2">
              {activities.map(a => (
                <div key={a.id} className="flex items-start gap-4 p-2 rounded-lg hover:bg-slate-800/30 transition-colors group">
                  <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${a.type === 'SOS' ? 'bg-red-500 animate-pulse' : 'bg-secondary'}`}></div>
                  <div className="min-w-0">
                    <p className={`font-bold text-sm truncate group-hover:text-white transition-colors ${a.type === 'SOS' ? 'text-red-400' : 'text-slate-200'}`}>{a.type} Alert</p>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{a.message}</p>
                    <p className="text-[10px] text-slate-500 mt-1 uppercase font-black">{new Date(a.timestamp).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
              {activities.length === 0 && <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest text-center py-12 italic opacity-50">Stable - No recent alerts</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
