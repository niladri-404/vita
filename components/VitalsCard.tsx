import React from 'react';
import { LucideIcon } from 'lucide-react';

interface VitalsCardProps {
  label: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  color: string;
  status: 'normal' | 'warning' | 'critical';
}

const VitalsCard: React.FC<VitalsCardProps> = ({ label, value, unit, icon: Icon, color, status }) => {
  const isNormal = status === 'normal';
  
  const iconBgMap = {
    'text-rose-600': 'bg-[#FDECEC]',
    'text-blue-600': 'bg-[#EBF2FF]',
    'text-amber-600': 'bg-[#FFF9EB]',
    'text-indigo-600': 'bg-[#EEF2FF]',
  };

  const iconBg = iconBgMap[color as keyof typeof iconBgMap] || 'bg-slate-50';

  return (
    <div className="soft-card p-6 flex flex-col justify-between h-[170px] group">
      <div className="flex justify-between items-start">
        <div className={`p-2.5 rounded-xl ${iconBg} ${color}`}>
          <Icon size={20} strokeWidth={2.5} />
        </div>
        <div className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${
          isNormal ? 'bg-[#E6F7EE] text-[#22C55E]' : 
          status === 'warning' ? 'bg-[#FFF9EB] text-[#F59E0B]' : 
          'bg-[#FDECEC] text-[#D32F2F]'
        }`}>
          {status}
        </div>
      </div>

      <div className="mt-4">
        <p className="text-[#64748B] text-xs font-medium mb-1">{label}</p>
        <div className="flex items-baseline gap-1.5">
          <span className="text-2xl font-bold text-[#111827] leading-none">
            {value}
          </span>
          <span className="text-[11px] font-medium text-slate-400">
            {unit}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VitalsCard;