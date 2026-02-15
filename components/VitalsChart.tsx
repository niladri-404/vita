import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Vitals } from '../types';

interface VitalsChartProps {
  data: Vitals[];
}

const VitalsChart: React.FC<VitalsChartProps> = ({ data }) => {
  const chartData = data.slice(-15).map(v => ({
    time: new Date(v.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    heartRate: v.heartRate,
    oxygen: v.oxygenLevel,
    temp: v.temperature
  }));

  const isDark = document.documentElement.classList.contains('dark');

  return (
    <div className="h-[350px] w-full glass-effect p-8 rounded-[40px] shadow-lg animate-fade-in border border-slate-200 dark:border-slate-800">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h3 className="dark:text-white font-black text-2xl tracking-tighter italic uppercase" style={{ color: '#000000' }}>Real-time Telemetry</h3>
          <p className="text-slate-600 dark:text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mt-1">Multi-sensor bio-analysis active</p>
        </div>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-600 shadow-[0_0_8px_rgba(225,29,72,0.4)]"></div>
            <span className="text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">Heart Rate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-600 shadow-[0_0_8px_rgba(37,99,235,0.4)]"></div>
            <span className="text-[10px] font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">Oxygen</span>
          </div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorHr" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#e11d48" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#e11d48" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="colorO2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4}/>
              <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid 
            strokeDasharray="4 4" 
            vertical={false} 
            stroke={isDark ? '#334155' : '#cbd5e1'} 
            strokeOpacity={0.6}
          />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 9, fill: isDark ? '#94a3b8' : '#475569', fontWeight: 900}}
            dy={10}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{fontSize: 9, fill: isDark ? '#94a3b8' : '#475569', fontWeight: 900}}
            dx={-10}
          />
          <Tooltip 
            contentStyle={{ 
              borderRadius: '24px', 
              border: isDark ? '1px solid #334155' : '1px solid #e2e8f0', 
              boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.2)',
              backgroundColor: isDark ? '#0f172a' : '#ffffff',
              padding: '20px'
            }}
            itemStyle={{ fontSize: '12px', fontWeight: '900', textTransform: 'uppercase' }}
            labelStyle={{ color: '#64748b', fontWeight: 'bold', marginBottom: '8px' }}
          />
          <Area 
            type="monotone" 
            dataKey="heartRate" 
            stroke="#e11d48" 
            strokeWidth={4} 
            fillOpacity={1} 
            fill="url(#colorHr)" 
            animationDuration={1500}
          />
          <Area 
            type="monotone" 
            dataKey="oxygen" 
            stroke="#2563eb" 
            strokeWidth={4} 
            fillOpacity={1} 
            fill="url(#colorO2)" 
            animationDuration={1500}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VitalsChart;