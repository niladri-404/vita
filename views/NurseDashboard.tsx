import React from 'react';
import { User, PatientRecord, Alert, Medicine, Appointment } from '../types';
import { Activity, Bell, Pill, CheckCircle2, MoreHorizontal, User as UserIcon, ShieldAlert, Heart, Droplets, Thermometer, ChevronRight, Zap } from 'lucide-react';

interface NurseDashboardProps {
  user: User;
  patients: PatientRecord[];
  alerts: Alert[];
  medicines: Medicine[];
  appointments: Appointment[];
  activeTab: string;
}

const NurseDashboard: React.FC<NurseDashboardProps> = ({ patients, alerts, activeTab }) => {
  return (
    <div className="space-y-12 animate-fade-in pb-20">
      <div className="flex items-center gap-5 mb-2">
        <div className="p-4 bg-white text-[#1E293B] border border-slate-100 rounded-[1.5rem] shadow-sm">
          <Activity size={28} strokeWidth={3} className="text-[#3B82F6]" />
        </div>
        <div>
          <h3 className="text-3xl font-black italic uppercase tracking-tighter text-slate-900">Ward Node Feed</h3>
          <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em]">Live Bio-metric Node Stream</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {patients.map(patient => {
          const current = patient.vitals[patient.vitals.length - 1];
          const hasCritical = alerts.some(a => a.patientId === patient.id && a.status === 'ACTIVE' && a.type === 'CRITICAL');
          const isAtRisk = current.heartRate > 120 || current.oxygenLevel < 92;
          
          return (
            <div key={patient.id} className={`soft-card relative overflow-hidden transition-all duration-300 group border-b-8 ${
              hasCritical ? 'border-b-rose-500 shadow-rose-500/10' : 
              isAtRisk ? 'border-b-amber-400 shadow-amber-500/10' : 
              'border-b-blue-500'
            }`}>
              <div className="p-10 bg-white">
                <div className="flex justify-between items-start mb-10">
                  <div className="flex items-center gap-6">
                    <div className={`w-16 h-16 rounded-[1.5rem] flex items-center justify-center font-black text-2xl italic shadow-sm transition-all ${
                      hasCritical ? 'bg-rose-600 text-white animate-pulse' : 'bg-[#EBF2FF] text-[#3B82F6]'
                    }`}>
                      {patient.name[0]}
                    </div>
                    <div>
                      <h3 className="font-black text-xl text-slate-900 italic leading-none mb-1">{patient.name}</h3>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sector B-04 &bull; {patient.id}</p>
                    </div>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest italic border ${
                    hasCritical ? 'bg-rose-50 text-rose-600 border-rose-100' : 'bg-slate-50 text-slate-500 border-slate-100'
                  }`}>
                    {hasCritical ? 'CRITICAL' : 'STABLE'}
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-10">
                  <div className="p-5 bg-slate-50 rounded-2xl text-center border-2 border-transparent group-hover:border-slate-100 transition-all">
                    <Heart size={16} className="mx-auto mb-3 text-rose-600" strokeWidth={3} />
                    <p className={`text-2xl font-black italic tracking-tighter ${current.heartRate > 120 ? 'text-rose-600 animate-pulse' : 'text-slate-900'}`}>{Math.round(current.heartRate)}</p>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">BPM</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-2xl text-center border-2 border-transparent group-hover:border-slate-100 transition-all">
                    <Droplets size={16} className="mx-auto mb-3 text-blue-600" strokeWidth={3} />
                    <p className={`text-2xl font-black italic tracking-tighter ${current.oxygenLevel < 92 ? 'text-rose-600 animate-pulse' : 'text-slate-900'}`}>{Math.round(current.oxygenLevel)}%</p>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">SpO2</p>
                  </div>
                  <div className="p-5 bg-slate-50 rounded-2xl text-center border-2 border-transparent group-hover:border-slate-100 transition-all">
                    <Thermometer size={16} className="mx-auto mb-3 text-amber-600" strokeWidth={3} />
                    <p className="text-2xl font-black italic tracking-tighter text-slate-900">{current.temperature.toFixed(1)}</p>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">DEG</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className={`flex-1 py-5 rounded-[1.5rem] font-black text-[11px] uppercase tracking-widest shadow-sm transition-all active:scale-95 ${
                    hasCritical ? 'bg-rose-600 text-white' : 'bg-[#1E293B] text-white hover:bg-slate-800'
                  }`}>Deploy Record Update</button>
                  <button className="px-6 py-5 bg-white border-2 border-slate-100 text-slate-900 rounded-[1.5rem] font-black text-[11px] uppercase tracking-widest hover:border-slate-900 transition-all active:scale-95">Meds</button>
                </div>
              </div>
              
              <div className="px-10 py-4 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full animate-pulse ${hasCritical ? 'bg-rose-600' : 'bg-emerald-500'}`}></div>
                      <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">Live Neural Link</span>
                  </div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">Ward Link #09</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alert Log Section */}
      <div className="animated-table-container mt-16">
        <div className="table-content-wrapper p-12">
          <div className="flex justify-between items-center mb-12">
              <div>
                 <h3 className="text-2xl font-black italic uppercase tracking-tighter text-slate-900">Tactical Alert Stream</h3>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1">Sector Surveillance History</p>
              </div>
              <span className="bg-rose-50 text-rose-600 text-[10px] font-black px-6 py-2.5 rounded-full uppercase tracking-widest border border-rose-100 italic">Sync Active</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Node Clock</th>
                  <th className="py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Subject</th>
                  <th className="py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 text-center">Threat Class</th>
                  <th className="py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right px-4">Protocol</th>
                </tr>
              </thead>
              <tbody>
                {alerts.slice(0, 8).map(a => (
                  <tr key={a.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors group">
                    <td className="py-8 px-4 font-black text-slate-500 italic text-[12px]">{new Date(a.timestamp).toLocaleTimeString()}</td>
                    <td className="py-8 px-4">
                      <div className="flex items-center gap-5">
                        <div className="w-10 h-10 rounded-xl bg-[#EBF2FF] text-[#3B82F6] flex items-center justify-center font-black text-[12px] italic shadow-sm">{a.patientName[0]}</div>
                        <span className="font-black text-slate-900 text-md italic">{a.patientName}</span>
                      </div>
                    </td>
                    <td className="py-8 px-4 text-center">
                      <span className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest italic border ${
                        a.status === 'ACTIVE' ? 'bg-rose-50 text-rose-600 border-rose-100 animate-pulse' : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="py-8 px-4 text-right">
                      <button className="text-slate-300 group-hover:text-slate-900 transition-all group-hover:scale-125"><ChevronRight size={24} strokeWidth={3} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NurseDashboard;