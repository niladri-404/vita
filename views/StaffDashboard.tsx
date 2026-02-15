import React from 'react';
import { User, PatientRecord, Alert, Medicine, Appointment } from '../types';
import { Settings, Wrench, CheckCircle, ShieldCheck, Clock, Activity, Zap, Box } from 'lucide-react';

interface StaffDashboardProps {
  user: User;
  patients: PatientRecord[];
  alerts: Alert[];
  medicines: Medicine[];
  appointments: Appointment[];
  activeTab: string;
}

const StaffDashboard: React.FC<StaffDashboardProps> = ({ user }) => {
  const getStatusClasses = (status: string) => {
    switch (status) {
      case 'In Progress':
        return 'bg-[#FEF3C7] text-[#92400E]';
      case 'Queued':
        return 'bg-[#DBEAFE] text-[#1D4ED8]';
      case 'Completed':
        return 'bg-[#DCFCE7] text-[#166534]';
      default:
        return 'bg-slate-100 text-slate-500';
    }
  };

  return (
    <div className="space-y-10 animate-fade-in pb-20">
       <div className="flex items-center gap-4 mb-2">
        <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg">
          <Settings size={24} />
        </div>
        <div>
          <h3 className="text-2xl font-black italic uppercase tracking-tighter text-slate-900 dark:text-white">Operational Logistics</h3>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Maintenance Control Terminal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Pending Repairs', val: '04', icon: Wrench, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: 'Asset Nodes', val: '256', icon: Box, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Uptime Index', val: '99.8%', icon: Zap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'Active Crew', val: '18', icon: Activity, color: 'text-indigo-600', bg: 'bg-indigo-50' }
        ].map((item, idx) => (
          <div key={idx} className="soft-card p-6 flex flex-col justify-between h-[160px] group">
            <div className="flex justify-between items-start">
              <div className={`p-3 rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform`}>
                <item.icon size={22} />
              </div>
            </div>
            <div>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{item.label}</p>
              <h3 className={`text-3xl font-black italic tracking-tighter mt-1 ${item.color}`}>{item.val}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="soft-card p-10 bg-white">
           <h4 className="text-sm font-black italic uppercase tracking-widest mb-8 text-slate-900 dark:text-white">Active Service Log</h4>
           <div className="space-y-6">
              {[
                { task: 'Ventilator V-402 Recalibration', loc: 'ICU Node A', status: 'In Progress', icon: Wrench },
                { task: 'HVAC Filter Replacement', loc: 'Level 4 Pharmacy', status: 'Queued', icon: Clock },
                { task: 'Network Node Stability Check', loc: 'Admin Core', status: 'Completed', icon: CheckCircle }
              ].map((task, idx) => (
                <div key={idx} className="flex items-center justify-between p-6 bg-white rounded-2xl border border-[#E5E7EB] shadow-[0px_8px_20px_rgba(0,0,0,0.08)] hover:border-blue-200 transition-all cursor-pointer group">
                  <div className="flex items-center gap-5">
                     <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-xl text-slate-900 dark:text-white shadow-sm group-hover:bg-white transition-colors">
                        <task.icon size={18} />
                     </div>
                     <div>
                        <p className="font-black text-[#111827] italic leading-none mb-1">{task.task}</p>
                        <p className="text-[10px] font-black text-[#6B7280] uppercase tracking-widest">{task.loc}</p>
                     </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest italic ${getStatusClasses(task.status)}`}>
                    {task.status}
                  </span>
                </div>
              ))}
           </div>
        </div>

        <div className="soft-card p-10 flex flex-col items-center justify-center border-dashed border-2 border-slate-100 bg-slate-50/30">
          <ShieldCheck className="text-slate-200 mb-6" size={64} strokeWidth={1} />
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 uppercase italic tracking-tighter">Facility Security Shield</h3>
          <p className="text-slate-400 font-black uppercase tracking-widest italic text-[10px] text-center max-w-[280px]">All operational shifts must be recorded on the decentralized hospital ledger before exiting the node.</p>
          <button className="mt-10 bg-slate-900 text-white px-10 py-5 rounded-3xl font-black text-[11px] uppercase tracking-widest shadow-2xl active:scale-95">
            Log Terminal Event
          </button>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;