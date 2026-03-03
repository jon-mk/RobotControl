
import React, { useState, useEffect } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';

const SystemCore: React.FC = () => {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [uptime, setUptime] = useState(0);

  // Generate mock real-time data
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const newPoint = {
          time: new Date().toLocaleTimeString([], { hour12: false, minute: '2-digit', second: '2-digit' }),
          load: 20 + Math.random() * 40,
          thermal: 35 + Math.random() * 15,
        };
        const updated = [...prev, newPoint].slice(-10);
        return updated;
      });
      setUptime(prev => prev + 1);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const hardwareStats = [
    { label: 'CPU CORE A', value: 42, color: '#06b6d4' },
    { label: 'CPU CORE B', value: 28, color: '#06b6d4' },
    { label: 'NEURAL NPU', value: 89, color: '#8b5cf6' },
    { label: 'IO BUS', value: 12, color: '#10b981' },
  ];

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-full p-4 md:p-8 space-y-8 overflow-y-auto">
      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-[10px] mono text-slate-500 uppercase mb-2">System Uptime</div>
          <div className="text-2xl font-bold tracking-tight text-cyan-400 mono">{formatTime(uptime)}</div>
        </div>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-[10px] mono text-slate-500 uppercase mb-2">Neural Synergy</div>
          <div className="text-2xl font-bold tracking-tight text-emerald-400 mono">98.4%</div>
        </div>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-[10px] mono text-slate-500 uppercase mb-2">Core Temp</div>
          <div className="text-2xl font-bold tracking-tight text-amber-400 mono">42.2°C</div>
        </div>
        <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl">
          <div className="text-[10px] mono text-slate-500 uppercase mb-2">Task Latency</div>
          <div className="text-2xl font-bold tracking-tight text-cyan-400 mono">14ms</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Load Chart */}
        <div className="lg:col-span-2 p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Neural Load History</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics}>
                <defs>
                  <linearGradient id="colorLoad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} />
                <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#06b6d4' }}
                />
                <Area type="monotone" dataKey="load" stroke="#06b6d4" fillOpacity={1} fill="url(#colorLoad)" />
                <Area type="monotone" dataKey="thermal" stroke="#f59e0b" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hardware Status */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Hardware Distribution</h3>
          <div className="space-y-6">
            {hardwareStats.map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-[10px] mono">
                  <span className="text-slate-500">{stat.label}</span>
                  <span className="text-slate-300">{stat.value}%</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-1.5">
                  <div 
                    className="h-full rounded-full transition-all duration-1000 shadow-[0_0_8px]"
                    style={{ 
                      width: `${stat.value}%`, 
                      backgroundColor: stat.color,
                      boxShadow: `0 0 8px ${stat.color}`
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
            <h4 className="text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-tight">Active Processes</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] mono text-slate-500">
                <span>visual_servoing.py</span>
                <span className="text-emerald-500">RUNNING</span>
              </div>
              <div className="flex items-center justify-between text-[11px] mono text-slate-500">
                <span>kinematics_v2.bin</span>
                <span className="text-emerald-500">RUNNING</span>
              </div>
              <div className="flex items-center justify-between text-[11px] mono text-slate-500">
                <span>self_repair_check</span>
                <span className="text-amber-500">QUEUED</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemCore;
