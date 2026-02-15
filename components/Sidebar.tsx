import React from 'react';
import { UserRole } from '../types';
import { 
  LayoutDashboard, 
  Users, 
  Stethoscope, 
  Pill, 
  Calendar, 
  Activity, 
  DollarSign, 
  Bell, 
  Settings,
  LogOut,
  ShieldAlert,
  Zap,
  Bot
} from 'lucide-react';

interface SidebarProps {
  role: UserRole;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab, onLogout }) => {
  const menuItems = {
    [UserRole.ADMIN]: [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, color: 'text-blue-500' },
      { id: 'staff', label: 'Management', icon: Users, color: 'text-violet-500' },
      { id: 'icu-priority', label: 'ICU Node', icon: ShieldAlert, color: 'text-rose-500' },
      { id: 'inventory', label: 'Pharmacy', icon: Pill, color: 'text-emerald-500' },
      { id: 'revenue', label: 'Revenue Hub', icon: DollarSign, color: 'text-amber-500' },
      { id: 'emergencies', label: 'Live Alerts', icon: Bell, color: 'text-rose-600' },
    ],
    [UserRole.DOCTOR]: [
      { id: 'dashboard', label: 'My Patients', icon: Users, color: 'text-blue-500' },
      { id: 'schedule', label: 'Schedule', icon: Calendar, color: 'text-violet-500' },
      { id: 'diagnosis', label: 'Neural Lab', icon: Stethoscope, color: 'text-emerald-500' },
    ],
    [UserRole.NURSE]: [
      { id: 'dashboard', label: 'Ward Feed', icon: Activity, color: 'text-rose-500' },
      { id: 'medication', label: 'Meds Link', icon: Pill, color: 'text-emerald-500' },
    ],
    [UserRole.PATIENT]: [
      { id: 'dashboard', label: 'My Health', icon: Activity, color: 'text-blue-500' },
      { id: 'medicine', label: 'Meds Adherence', icon: Pill, color: 'text-emerald-500' },
      { id: 'ai-assistant', label: 'AI Assistant', icon: Bot, color: 'text-blue-600' },
      { id: 'appointments', label: 'Care Slots', icon: Calendar, color: 'text-violet-500' },
    ],
    [UserRole.STAFF]: [
      { id: 'dashboard', label: 'Ops Control', icon: LayoutDashboard, color: 'text-blue-500' },
      { id: 'tasks', label: 'Maintenance', icon: Settings, color: 'text-amber-500' },
    ],
  };

  const items = menuItems[role] || [];

  return (
    <div className="w-72 h-full bg-white flex flex-col border-r border-blue-50 transition-all">
      <div className="p-8 mb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 gradient-blue rounded-xl text-white shadow-lg shadow-blue-500/30">
            <Zap size={22} fill="white" strokeWidth={3} />
          </div>
          <div>
            <h1 className="font-extrabold text-xl text-slate-800 tracking-tight leading-none">VitaSync</h1>
            <p className="text-[9px] font-bold text-blue-500 uppercase tracking-widest mt-1">Smart Hospital AI</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto custom-scrollbar">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-blue-50 text-blue-600 shadow-sm' 
                  : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'
              }`}
            >
              <div className={`p-2 rounded-lg transition-colors ${isActive ? 'bg-white shadow-sm ' + item.color : 'bg-transparent text-slate-300 group-hover:' + item.color}`}>
                <Icon size={18} strokeWidth={isActive ? 3 : 2} />
              </div>
              <span className={`text-xs font-bold tracking-wide ${isActive ? 'text-blue-600' : ''}`}>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-6 space-y-2 border-t border-slate-50">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all text-xs font-bold group"
        >
          <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-rose-100 transition-colors">
            <LogOut size={18} strokeWidth={3} />
          </div>
          <span>Exit Node</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;