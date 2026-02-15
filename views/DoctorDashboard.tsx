import React, { useState } from 'react';
import { User, PatientRecord, Alert, Medicine, Appointment, Prescription } from '../types';
import { 
  Users, Clipboard, Plus, Search, Heart, 
  Droplets, Thermometer, ChevronRight, ChevronLeft, 
  Stethoscope, Clock, Calendar, CheckCircle2, AlertCircle,
  Pill, Activity, ShieldCheck, Zap
} from 'lucide-react';
import VitalsChart from '../components/VitalsChart';

interface DoctorDashboardProps {
  user: User;
  patients: PatientRecord[];
  alerts: Alert[];
  medicines: Medicine[];
  appointments: Appointment[];
  activeTab: string;
  setPatients: React.Dispatch<React.SetStateAction<PatientRecord[]>>;
  setAlerts: React.Dispatch<React.SetStateAction<Alert[]>>;
}

const DoctorDashboard: React.FC<DoctorDashboardProps> = ({ 
  patients, user, activeTab, alerts, medicines, setPatients, setAlerts 
}) => {
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'vitals' | 'diagnosis' | 'prescriptions'>('vitals');
  
  const [diagText, setDiagText] = useState('');
  const [prescMed, setPrescMed] = useState('');
  const [prescDose, setPrescDose] = useState('');
  const [prescFreq, setPrescFreq] = useState('');

  const myPatients = patients.filter(p => p.doctorId === user.id);
  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const handleAddDiagnosis = () => {
    if (!diagText || !selectedPatientId) return;
    setPatients(prev => prev.map(p => {
      if (p.id === selectedPatientId) {
        return { ...p, diagnoses: [diagText, ...p.diagnoses] };
      }
      return p;
    }));
    setDiagText('');
  };

  const handleAddPrescription = () => {
    if (!prescMed || !selectedPatientId) return;
    const newPresc: Prescription = {
      id: Date.now().toString(),
      medicineName: prescMed,
      dosage: prescDose,
      frequency: prescFreq,
      doctorName: user.name,
      date: new Date().toLocaleDateString()
    };
    setPatients(prev => prev.map(p => {
      if (p.id === selectedPatientId) {
        return { ...p, prescriptions: [newPresc, ...p.prescriptions] };
      }
      return p;
    }));
    setPrescMed('');
    setPrescDose('');
    setPrescFreq('');
  };

  if (activeTab === 'schedule') {
    return (
      <div className="space-y-10 animate-fade-in pb-10 bg-white">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <Calendar size={24} strokeWidth={3} className="text-[#3B82F6]" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight text-slate-800">Availability Hub</h3>
            <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Shift Parameters</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="soft-card p-10 border-none bg-white">
            <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">OPD Rotation</h4>
            <div className="space-y-8">
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-1">Active Days</label>
                <div className="flex flex-wrap gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                    <button key={day} className={`px-4 py-2.5 rounded-xl border text-[10px] font-bold uppercase transition-all ${['Mon', 'Wed', 'Fri'].includes(day) ? 'bg-[#3B82F6] border-[#3B82F6] text-white shadow-md' : 'bg-white border-slate-100 text-slate-400'}`}>
                      {day}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-1">Consultation Fee</label>
                <div className="relative">
                  <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-blue-600 text-lg">₹</span>
                  <input type="number" defaultValue="1500" className="w-full pl-12 pr-6 py-4 bg-slate-50 border-none rounded-2xl font-bold text-slate-800 text-xl outline-none focus:bg-white transition-all shadow-inner" />
                </div>
              </div>
              <button className="w-full gradient-blue text-white py-4.5 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg">
                Update Schedule
              </button>
            </div>
          </div>

          <div className="soft-card p-12 flex flex-col items-center justify-center border-dashed border-2 border-slate-100 bg-white">
            <div className="w-16 h-16 bg-[#EBF2FF] rounded-2xl flex items-center justify-center shadow-sm mb-6">
               <Clock className="text-[#3B82F6]" size={32} strokeWidth={2.5} />
            </div>
            <p className="text-slate-800 font-bold text-lg text-center leading-none">Next Deployment</p>
            <p className="text-blue-500 font-bold uppercase tracking-widest text-[9px] mt-2">Tomorrow, 09:00 AM • B-Wing Ward</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in pb-10 bg-white">
       <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <Users size={24} strokeWidth={3} className="text-[#3B82F6]" />
          </div>
          <div>
            <h3 className="text-2xl font-black tracking-tight text-slate-800">Clinical Ward Analysis</h3>
            <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Surveillance Feed</p>
          </div>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-white">
        <div className={`lg:col-span-4 space-y-6 ${selectedPatientId ? 'hidden lg:block' : 'block'}`}>
          <div className="soft-card p-6 border-none bg-white">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Ward Roster</h3>
              <span className="bg-blue-50 text-blue-600 text-[9px] font-bold px-3 py-1 rounded-full uppercase">{myPatients.length} Active</span>
            </div>
            
            <div className="relative mb-6">
              <input 
                type="text" 
                placeholder="Query Patient..." 
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl text-[10px] font-bold uppercase tracking-widest text-slate-800 outline-none focus:bg-white transition-all shadow-inner"
              />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={16} />
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
              {myPatients.map(p => {
                const current = p.vitals[p.vitals.length - 1];
                const isUnstable = current.heartRate > 120 || current.oxygenLevel < 92;
                const isActive = selectedPatientId === p.id;
                
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPatientId(p.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${
                      isActive 
                      ? 'gradient-blue text-white shadow-lg' 
                      : 'bg-white hover:bg-slate-50 border border-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                        isUnstable && !isActive ? 'bg-rose-500 text-white animate-pulse' : 
                        isActive ? 'bg-white/20' : 'bg-slate-50 text-slate-400'
                      }`}>
                        {p.name[0]}
                      </div>
                      <div className="text-left">
                        <p className={`font-bold text-sm leading-none mb-1 ${isActive ? 'text-white' : 'text-slate-700'}`}>{p.name}</p>
                        <p className={`text-[8px] font-bold uppercase ${isActive ? 'text-blue-100' : 'text-slate-400'}`}>ID: {p.id}</p>
                      </div>
                    </div>
                    <ChevronRight size={18} className={isActive ? 'text-white' : 'text-slate-200'} />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className={`lg:col-span-8 ${selectedPatientId ? 'block' : 'hidden lg:block'}`}>
          {selectedPatient ? (
            <div className="space-y-6 animate-fade-in bg-white">
              <div className="soft-card p-8 border-none relative overflow-hidden bg-white">
                  <button 
                    onClick={() => setSelectedPatientId(null)}
                    className="lg:hidden flex items-center gap-2 text-blue-600 font-bold text-[9px] uppercase tracking-widest mb-6 px-4 py-2 bg-blue-50 rounded-xl w-fit"
                  >
                    <ChevronLeft size={14} /> Back to Roster
                  </button>
                  <div className="flex flex-col md:flex-row items-center gap-6">
                      <div className="w-20 h-20 gradient-blue text-white rounded-2xl flex items-center justify-center text-3xl font-black shadow-lg">
                          {selectedPatient.name[0]}
                      </div>
                      <div className="text-center md:text-left">
                          <h2 className="text-3xl font-black text-slate-800 tracking-tight leading-none mb-3">{selectedPatient.name}</h2>
                          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                              <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-50 px-3 py-1.5 rounded-full">ID: {selectedPatient.id}</span>
                              <span className="text-[9px] font-bold text-slate-400 uppercase bg-slate-50 px-3 py-1.5 rounded-full">Ward: ICU-04</span>
                              <span className="text-[9px] font-bold text-rose-500 uppercase bg-rose-50 px-3 py-1.5 rounded-full border border-rose-100">Critical Node</span>
                          </div>
                      </div>
                  </div>
                  
                  <div className="flex gap-8 mt-10 border-b border-slate-50">
                    {(['vitals', 'diagnosis', 'prescriptions'] as const).map(t => (
                      <button
                        key={t}
                        onClick={() => setDetailTab(t)}
                        className={`pb-4 px-2 text-[10px] font-bold uppercase tracking-widest transition-all relative ${
                          detailTab === t ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        {t} Analysis
                        {detailTab === t && <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600 rounded-full"></div>}
                      </button>
                    ))}
                  </div>
              </div>

              {detailTab === 'vitals' && (
                <div className="space-y-6 animate-fade-in bg-white">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {[
                      { label: 'Pulse Rate', val: Math.round(selectedPatient.vitals[selectedPatient.vitals.length-1].heartRate), unit: 'BPM', icon: Heart, color: 'text-rose-500', bg: 'bg-rose-50' },
                      { label: 'Oxygen Sat', val: Math.round(selectedPatient.vitals[selectedPatient.vitals.length-1].oxygenLevel), unit: '%', icon: Droplets, color: 'text-blue-500', bg: 'bg-blue-50' },
                      { label: 'Body Temp', val: selectedPatient.vitals[selectedPatient.vitals.length-1].temperature.toFixed(1), unit: '°F', icon: Thermometer, color: 'text-amber-500', bg: 'bg-amber-50' }
                    ].map((item, idx) => (
                      <div key={idx} className="soft-card p-6 flex flex-col justify-between h-[150px] border-none group bg-white">
                        <div className={`p-3 w-fit rounded-xl ${item.bg} ${item.color} group-hover:scale-110 transition-transform shadow-sm`}>
                          <item.icon size={20} strokeWidth={3} />
                        </div>
                        <div>
                          <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest mb-1">{item.label}</p>
                          <div className="flex items-baseline gap-2">
                            <h3 className={`text-3xl font-black ${item.color}`}>{item.val}</h3>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">{item.unit}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="soft-card p-8 border-none h-[450px] bg-white">
                    <VitalsChart data={selectedPatient.vitals} />
                  </div>
                </div>
              )}

              {detailTab === 'diagnosis' && (
                <div className="space-y-6 animate-fade-in bg-white">
                  <div className="soft-card p-8 border-none bg-white">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 bg-[#E6F7EE] text-[#10B981] rounded-xl shadow-sm">
                        <Clipboard size={22} strokeWidth={3} />
                      </div>
                      <h3 className="font-bold text-lg text-slate-800 uppercase tracking-tight">Clinical Assessment</h3>
                    </div>
                    <textarea 
                      value={diagText}
                      onChange={e => setDiagText(e.target.value)}
                      placeholder="Add clinical observations..."
                      className="w-full h-48 p-6 bg-slate-50 rounded-2xl border-none shadow-inner outline-none font-medium text-slate-700 placeholder:text-slate-300 focus:bg-white transition-all resize-none"
                    />
                    <button 
                      onClick={handleAddDiagnosis}
                      className="mt-8 w-full gradient-emerald text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg"
                    >
                      Commit to Records
                    </button>
                  </div>
                </div>
              )}

              {detailTab === 'prescriptions' && (
                <div className="space-y-6 animate-fade-in bg-white">
                  <div className="soft-card p-8 border-none bg-white">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="p-3 bg-[#EBF2FF] text-[#3B82F6] rounded-xl shadow-sm">
                        <Pill size={22} strokeWidth={3} />
                      </div>
                      <h3 className="font-bold text-lg text-slate-800 uppercase tracking-tight">Medication Link</h3>
                    </div>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-1">Select Medicine</label>
                        <select 
                          value={prescMed}
                          onChange={e => setPrescMed(e.target.value)}
                          className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none font-bold text-slate-700 shadow-inner outline-none focus:bg-white transition-all"
                        >
                          <option value="">Choose item...</option>
                          {medicines.map(m => (
                            <option key={m.id} value={m.name}>{m.name} (Stock: {m.stock})</option>
                          ))}
                        </select>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-1">Dosage</label>
                          <input 
                            type="text" 
                            value={prescDose}
                            onChange={e => setPrescDose(e.target.value)}
                            placeholder="e.g. 500mg" 
                            className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none font-bold text-slate-700 shadow-inner outline-none focus:bg-white transition-all"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-3 ml-1">Frequency</label>
                          <input 
                            type="text" 
                            value={prescFreq}
                            onChange={e => setPrescFreq(e.target.value)}
                            placeholder="e.g. 1-0-1" 
                            className="w-full px-5 py-4 bg-slate-50 rounded-2xl border-none font-bold text-slate-700 shadow-inner outline-none focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={handleAddPrescription}
                      className="mt-8 w-full gradient-blue text-white py-4 rounded-2xl font-bold text-xs uppercase tracking-widest shadow-lg"
                    >
                      Authorize Treatment
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="soft-card p-20 h-[600px] flex flex-col items-center justify-center text-center bg-white border-dashed border-2 border-slate-100">
              <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center shadow-sm mb-8">
                 <Stethoscope size={40} className="text-blue-200" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">Awaiting Personnel Link</h3>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest max-w-[200px] leading-relaxed">Select a patient identity from the roster to start analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;