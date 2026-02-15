
import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, DollarSign, Activity, ShieldCheck, 
  TrendingUp, AlertCircle, ChevronRight, Truck, 
  MapPin, Pill, Plus, Minus, Stethoscope, 
  BellRing, Check, Search, AlertTriangle, Zap,
  ShieldAlert, CreditCard, CheckCircle, Navigation,
  Building2, Hospital
} from 'lucide-react';
import * as Backend from '../script.js';
import { EmergencyRequest } from '../App';

interface AdminDashboardProps {
  activeTab: string;
  emergencyRequests: EmergencyRequest[];
  ambulanceActive: any[];
  sendAmbulance: (id: string) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  activeTab, 
  emergencyRequests, 
  ambulanceActive, 
  sendAmbulance 
}) => {
  const [data, setData] = useState<any>(null);
  const [selectedHospital, setSelectedHospital] = useState('Kolkata');
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<any>(null);

  const handleHospitalChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const hospitalKey = e.target.value;
    setIsRefreshing(true);
    setSelectedHospital(hospitalKey);
    
    // Switch Backend State
    Backend.switchHospital(hospitalKey);
    
    // Simulate content refresh delay for UX
    setTimeout(() => {
      refreshData();
      setIsRefreshing(false);
    }, 400);
  };

  const refreshData = () => {
    setData({
      summary: Backend.getManagementSummary(),
      icuList: Backend.rankICUPriority(),
      pharmacy: [...Backend.medicines],
      revenue: Backend.getRevenueReport(),
      alerts: [...Backend.alerts].filter(a => a.status === 'ACTIVE'),
      bedData: Backend.getICUBedData()
    });
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (activeTab === 'revenue' && chartRef.current && data) {
      if (chartInstance.current) chartInstance.current.destroy();
      
      const ctx = chartRef.current.getContext('2d');
      if (ctx) {
        chartInstance.current = new (window as any).Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['Doc Fees', 'ICU', 'Room'],
            datasets: [{
              label: 'Revenue (₹)',
              data: [data.revenue.doctorFees, data.revenue.icuCharges, data.revenue.roomCharges],
              backgroundColor: ['#3B82F6', '#22C55E', '#8B5CF6'],
              borderRadius: 12,
              barThickness: 32
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { 
              y: { 
                beginAtZero: true, 
                grid: { color: '#F1F5F9' },
                ticks: { font: { weight: '600', size: 10 }, color: '#94A3B8' }
              }, 
              x: { 
                grid: { display: false },
                ticks: { font: { weight: '600', size: 10 }, color: '#64748B' }
              } 
            }
          }
        });
      }
    }
  }, [activeTab, data]);

  if (!data) return null;

  // Use current state of Backend for the info card
  const h = Backend.hospitals[selectedHospital.toLowerCase()] || Backend.hospitals['kolkata'];

  const renderMultiHospitalSelector = () => (
    <div className="mb-10 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl shadow-sm border border-blue-100">
            <Building2 size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Network Command</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Hospital Switch</p>
          </div>
        </div>
        
        <div className="relative w-full sm:w-64">
          <select 
            id="hospitalSelectDropdown"
            value={selectedHospital}
            onChange={handleHospitalChange}
            className="w-full pl-5 pr-10 py-3 bg-white border border-slate-200 rounded-2xl font-bold text-[11px] uppercase tracking-widest text-slate-700 shadow-sm outline-none appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all cursor-pointer"
          >
            <option value="Kolkata">Kolkata Division</option>
            <option value="Delhi">Delhi Division</option>
            <option value="Mumbai">Mumbai Division</option>
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
             <Hospital size={16} />
          </div>
        </div>
      </div>

      {/* Hospital Info Card */}
      <div className={`soft-card p-8 bg-white overflow-hidden transition-all duration-500 hover:shadow-xl group ${isRefreshing ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}>
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 gradient-blue rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
               <Hospital size={32} strokeWidth={2.5} />
            </div>
            <div>
              <h2 id="hospitalName" className="text-3xl font-black text-slate-900 tracking-tighter uppercase italic">{h.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Operational Unit Active &bull; Alpha-Sector</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 w-full lg:w-auto">
             <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">ICU Capacity</p>
                <p id="hospitalBeds" className="text-xl font-black text-slate-900 italic tracking-tighter">{h.totalBeds - h.occupiedBeds} / {h.totalBeds} <span className="text-[10px] text-slate-400 not-italic">BEDS</span></p>
             </div>
             <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Medical Personnel</p>
                <p id="hospitalDoctors" className="text-xl font-black text-slate-900 italic tracking-tighter">{h.doctors} <span className="text-[10px] text-slate-400 not-italic">STAFF</span></p>
             </div>
             <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Hub Revenue</p>
                <p id="hospitalRevenue" className="text-xl font-black text-emerald-600 italic tracking-tighter">₹{(h.revenue / 1000).toFixed(1)}k</p>
             </div>
             <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Alerts</p>
                <p id="hospitalAlerts" className="text-xl font-black text-rose-600 italic tracking-tighter">{h.alerts} <span className="text-[10px] text-slate-400 not-italic">SOS</span></p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBedManagement = () => {
    const { bedData } = data;
    const statusColorClass = bedData.statusColorClass;

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[#1E293B]">ICU Bed Management</h3>
            <p className="text-[11px] font-medium text-slate-400 uppercase tracking-widest mt-1">Real-time Capacity Tracking</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total ICU Beds', val: bedData.totalBeds, sub: 'Facility Total', icon: Activity, color: 'text-blue-500', bg: 'bg-blue-50' },
            { label: 'Occupied Beds', val: bedData.occupiedBeds, sub: 'Current Patients', icon: Users, color: 'text-slate-600', bg: 'bg-slate-50' },
            { label: 'Available Beds', val: bedData.available, sub: 'Immediate Entry', icon: Check, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { label: 'Occupancy', val: bedData.percentage + '%', sub: bedData.statusText, icon: TrendingUp, color: bedData.percentage > 80 ? 'text-rose-500' : 'text-amber-500', bg: bedData.percentage > 80 ? 'bg-rose-50' : 'bg-amber-50' }
          ].map((item, idx) => (
            <div key={idx} className="soft-card p-6 flex flex-col justify-between h-[150px] hover:shadow-lg transition-all duration-300 cursor-default bg-white">
              <div className={`p-2 w-fit rounded-xl ${item.bg} ${item.color}`}>
                <item.icon size={20} strokeWidth={2.5} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-[#111827]">{item.val}</h4>
                <p className="text-[#64748B] text-[11px] font-medium uppercase tracking-wider">{item.label}</p>
                <p className="text-[10px] text-slate-400 mt-1">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="soft-card p-8 bg-white border-none">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-semibold text-slate-700">ICU Occupancy</span>
            <span className="text-sm font-bold text-slate-900">{bedData.percentage}%</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div 
              className={`h-full transition-all duration-1000 ease-out ${statusColorClass}`}
              style={{ width: `${bedData.percentage}%` }}
            ></div>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${statusColorClass} animate-pulse`}></div>
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
              Status Indicator: {bedData.statusText}
            </p>
          </div>
        </div>
      </div>
    );
  };

  const renderAmbulanceDispatch = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#1E293B]">Fleet Response Control</h3>
          <p className="text-[11px] font-medium text-slate-400 uppercase tracking-widest mt-1">Emergency Dispatch Management</p>
        </div>
        <div className="flex gap-2">
           <div className="bg-rose-50 text-rose-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase border border-rose-100">
             {emergencyRequests.length} Pending
           </div>
           <div className="bg-blue-50 text-blue-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase border border-blue-100">
             {ambulanceActive.length} In-Transit
           </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pending Requests */}
        <div className="soft-card p-6 bg-white">
           <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Incoming SOS Requests</h4>
           {emergencyRequests.length === 0 ? (
             <div className="py-12 flex flex-col items-center opacity-30">
               <BellRing className="text-slate-300 mb-2" size={32} />
               <p className="text-[10px] font-bold uppercase tracking-widest">No active SOS signals</p>
             </div>
           ) : (
             <div className="space-y-4">
               {emergencyRequests.map(req => (
                 <div key={req.id} className="flex items-center justify-between p-4 bg-rose-50/30 border border-rose-100 rounded-2xl group transition-all hover:bg-rose-50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-rose-600 text-white rounded-xl flex items-center justify-center font-bold shadow-lg shadow-rose-600/20">
                        {req.name[0]}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm leading-none mb-1">{req.name}</p>
                        <p className="text-[9px] font-bold text-rose-500 uppercase">Risk Level: {req.riskScore}%</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => sendAmbulance(req.id)}
                      className="gradient-blue text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
                    >
                      <Navigation size={14} /> Dispatch
                    </button>
                 </div>
               ))}
             </div>
           )}
        </div>

        {/* Active Fleet */}
        <div className="soft-card p-6 bg-white">
           <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">Active Fleet Tracking</h4>
           {ambulanceActive.length === 0 ? (
             <div className="py-12 flex flex-col items-center opacity-30">
               <Truck className="text-slate-300 mb-2" size={32} />
               <p className="text-[10px] font-bold uppercase tracking-widest">Fleet currently stationary</p>
             </div>
           ) : (
             <div className="space-y-4">
               {ambulanceActive.map(amb => (
                 <div key={amb.id} className="flex items-center justify-between p-4 bg-blue-50/30 border border-blue-100 rounded-2xl">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                        <Truck size={18} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 text-sm leading-none mb-1">{amb.name}</p>
                        <p className="text-[9px] font-bold text-blue-500 uppercase">{amb.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter italic">ETA 8m</span>
                       <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                    </div>
                 </div>
               ))}
             </div>
           )}
        </div>
      </div>
    </div>
  );

  const renderManagement = () => (
    <div className={`space-y-12 animate-fade-in pb-10 transition-opacity duration-300 ${isRefreshing ? 'opacity-50' : 'opacity-100'}`}>
      {renderMultiHospitalSelector()}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Patients', val: data.summary.total, icon: Users, color: 'text-[#3B82F6]', bg: 'bg-[#EBF2FF]' },
          { label: 'Critical Cases', val: data.summary.critical, icon: AlertCircle, color: 'text-[#D32F2F]', bg: 'bg-[#FDECEC]' },
          { label: 'Active Revenue', val: '₹' + (data.revenue.grandTotal / 1000).toFixed(1) + 'k', icon: TrendingUp, color: 'text-[#22C55E]', bg: 'bg-[#E6F7EE]' },
          { label: 'Staff Activity', val: data.summary.doctorCount, icon: Stethoscope, color: 'text-violet-500', bg: 'bg-violet-50' }
        ].map((item, idx) => (
          <div key={idx} className="soft-card p-6 flex flex-col justify-between h-[160px]">
            <div className="flex justify-between items-start">
              <div className={`p-2.5 rounded-xl ${item.bg} ${item.color}`}>
                <item.icon size={20} strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <p className="text-[#64748B] text-sm font-medium mb-1">{item.label}</p>
              <h3 className={`text-3xl font-bold text-[#111827]`}>{item.val}</h3>
            </div>
          </div>
        ))}
      </div>

      {renderBedManagement()}
      
      {/* Enhanced Emergency Section */}
      {renderAmbulanceDispatch()}

      <div className="animated-table-container">
        <div className="table-content-wrapper p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-semibold text-[#1E293B]">ICU Priority Ranking</h3>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-widest mt-1">AI Sorted Analysis</p>
            </div>
            <span className="bg-[#EBF2FF] text-[#3B82F6] text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
               AI POWERED
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4">Subject</th>
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 text-center">Risk</th>
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 text-center">SpO2</th>
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.icuList.map((p: any, idx: number) => (
                  <tr key={p.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="py-5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs">{p.name[0]}</div>
                        <span className="font-semibold text-[#1E293B] text-sm">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-5 px-4 text-center">
                       <span className={`font-bold text-sm ${p.riskScore > 80 ? 'text-[#D32F2F]' : 'text-slate-700'}`}>{p.riskScore}%</span>
                    </td>
                    <td className="py-5 px-4 text-center font-bold text-sm text-[#3B82F6]">{p.oxygen}%</td>
                    <td className="py-5 px-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase ${
                            p.riskScore > 80 ? 'bg-[#FDECEC] text-[#D32F2F]' : 'bg-[#E6F7EE] text-[#22C55E]'
                        }`}>
                            {p.status}
                        </span>
                        {p.status !== 'Discharged' && (
                            <button 
                                onClick={() => { Backend.dischargePatient(p.id); refreshData(); }}
                                title="Discharge Patient"
                                className="p-1 hover:bg-rose-50 rounded-lg text-slate-400 hover:text-rose-600 transition-all"
                            >
                                <CheckCircle size={14} />
                            </button>
                        )}
                      </div>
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

  const renderICU = () => (
    <div className="space-y-8 animate-fade-in pb-10">
      {renderMultiHospitalSelector()}
      {renderBedManagement()}
      <div className="animated-table-container">
        <div className="table-content-wrapper p-8">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-semibold text-[#1E293B]">ICU Priority Ranking</h3>
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-widest mt-1">AI Sorted Analysis</p>
            </div>
            <span className="bg-[#EBF2FF] text-[#3B82F6] text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-2">
               AI POWERED
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50">
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4">Subject</th>
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 text-center">Risk</th>
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest px-4 text-center">SpO2</th>
                  <th className="pb-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {data.icuList.map((p: any, idx: number) => (
                  <tr key={p.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="py-5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500 text-xs">{p.name[0]}</div>
                        <span className="font-semibold text-[#1E293B] text-sm">{p.name}</span>
                      </div>
                    </td>
                    <td className="py-5 px-4 text-center">
                       <span className={`font-bold text-sm ${p.riskScore > 80 ? 'text-[#D32F2F]' : 'text-slate-700'}`}>{p.riskScore}%</span>
                    </td>
                    <td className="py-5 px-4 text-center font-bold text-sm text-[#3B82F6]">{p.oxygen}%</td>
                    <td className="py-5 px-4 text-right">
                      <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase ${
                        p.riskScore > 80 ? 'bg-[#FDECEC] text-[#D32F2F]' : 'bg-[#E6F7EE] text-[#22C55E]'
                      }`}>
                        {p.status}
                      </span>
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

  const renderPharmacy = () => (
    <div className="space-y-6 animate-fade-in">
      {renderMultiHospitalSelector()}
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-[#1E293B]">Neural Pharmacy Inventory</h3>
        <button className="bg-[#3B82F6] text-white px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 hover:bg-blue-600 transition-all shadow-sm">
          <Plus size={16} /> New Asset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.pharmacy.map((m: any) => {
          const status = Backend.getStockStatus(m.stock);
          const isCritical = m.stock < 10;
          return (
            <div key={m.id} className="soft-card p-6 flex flex-col justify-between group bg-white">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-2.5 rounded-xl ${isCritical ? 'bg-[#FDECEC] text-[#D32F2F]' : 'bg-[#E6F7EE] text-[#22C55E]'}`}>
                    <Pill size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm leading-tight">{m.name}</h4>
                    <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest mt-0.5">ID: {m.id}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-2xl font-bold text-slate-900 leading-none">{m.stock} <span className="text-xs text-slate-400 font-medium">units</span></p>
                  <span className={`px-2.5 py-0.5 mt-2 inline-block rounded-full text-[8px] font-bold uppercase border ${status.color}`}>
                    {status.label}
                  </span>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { Backend.updateMedicineStock(m.id, -5); refreshData(); }} className="p-1.5 bg-slate-50 text-slate-400 rounded-lg hover:bg-rose-50 hover:text-rose-600 transition-all"><Minus size={14} /></button>
                  <button onClick={() => { Backend.updateMedicineStock(m.id, 5); refreshData(); }} className="p-1.5 bg-slate-50 text-slate-400 rounded-xl hover:bg-emerald-50 hover:text-emerald-600 transition-all"><Plus size={14} /></button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderRevenue = () => (
    <div className="space-y-8 animate-fade-in">
      {renderMultiHospitalSelector()}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="soft-card p-6 bg-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-[#EBF2FF] text-[#3B82F6] rounded-xl"><DollarSign size={20} /></div>
            <p className="text-xs font-semibold text-[#64748B]">Total Revenue</p>
          </div>
          <h3 className="text-2xl font-bold text-[#111827]">₹{data.revenue.grandTotal.toLocaleString()}</h3>
          <p className="text-[10px] text-[#22C55E] font-bold mt-2 uppercase">↑ 12.4% THIS MONTH</p>
        </div>
        <div className="soft-card p-6 bg-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-[#E6F7EE] text-[#22C55E] rounded-xl"><Check size={20} /></div>
            <p className="text-xs font-semibold text-[#64748B]">Collections</p>
          </div>
          <h3 className="text-2xl font-bold text-[#111827]">₹{data.revenue.icuCharges.toLocaleString()}</h3>
          <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase">SETTLED INVOICES</p>
        </div>
        <div className="soft-card p-6 bg-white">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 bg-violet-50 text-violet-600 rounded-xl"><CreditCard size={20} /></div>
            <p className="text-xs font-semibold text-[#64748B]">Outstanding</p>
          </div>
          <h3 className="text-2xl font-bold text-[#111827]">₹{data.revenue.roomCharges.toLocaleString()}</h3>
          <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase">PENDING NODES</p>
        </div>
      </div>

      <div className="soft-card p-8 h-[400px] bg-white">
         <div className="flex justify-between items-center mb-10">
           <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Revenue Analytic Node</h3>
         </div>
         <div className="h-[300px]">
            <canvas ref={chartRef}></canvas>
         </div>
      </div>
    </div>
  );

  const renderAlerts = () => (
    <div className="space-y-6 animate-fade-in">
      {renderMultiHospitalSelector()}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold text-[#1E293B]">Active Emergencies</h3>
        <span className="text-[10px] font-bold text-[#3B82F6] hover:underline cursor-pointer uppercase">VIEW ALL</span>
      </div>
      
      {/* Show Dispatch UI even in alerts tab for visibility */}
      {renderAmbulanceDispatch()}

      {data.alerts.length === 0 ? (
        <div className="soft-card p-20 text-center bg-white border-dashed border-2 border-slate-100 flex flex-col items-center">
           <ShieldCheck size={48} className="text-[#22C55E] mb-4 opacity-20" />
           <p className="text-sm font-medium text-slate-400">All systems within normal thresholds.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 mt-6">
          {data.alerts.map((a: any) => (
            <div key={a.id} className="soft-card p-6 flex items-center justify-between group border-l-4 border-l-[#D32F2F] bg-white">
              <div className="flex items-center gap-6">
                <div className="w-12 h-12 bg-[#FDECEC] text-[#D32F2F] rounded-xl flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-[#1E293B] text-md">{a.patientName} &bull; <span className="text-[#D32F2F] text-xs uppercase">{a.type}</span></h4>
                  <p className="text-slate-500 text-xs font-medium mt-0.5">"{a.message}"</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-2">{new Date(a.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
              <button 
                onClick={() => { Backend.resolveAlert(a.id); refreshData(); }}
                className="bg-[#E6F7EE] text-[#22C55E] font-bold text-[10px] uppercase px-4 py-2 rounded-xl hover:bg-[#22C55E] hover:text-white transition-all"
              >
                Resolve
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  switch (activeTab) {
    case 'dashboard': return renderManagement();
    case 'staff': return renderManagement();
    case 'icu-priority': return renderICU();
    case 'inventory': return renderPharmacy();
    case 'revenue': return renderRevenue();
    case 'emergencies': return renderAlerts();
    default: return renderManagement();
  }
};

export default AdminDashboard;
