import React, { useState } from 'react';
import { Heart, Thermometer, Droplets, Moon, ShieldCheck, CheckSquare, Activity, Truck, AlertTriangle, ChevronRight, Zap, Navigation, Pill, CheckCircle2, Bot, Send, User as UserIcon, MessageSquare, RotateCcw, X } from 'lucide-react';
import { User, PatientRecord, Alert, Medicine, Appointment, AmbulanceEvent } from '../types';
import VitalsCard from '../components/VitalsCard';
import VitalsChart from '../components/VitalsChart';
import { EmergencyRequest } from '../App';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface PatientDashboardProps {
  user: User;
  patients: PatientRecord[];
  activeTab: string;
  alerts: Alert[];
  medicines: Medicine[];
  appointments: Appointment[];
  activeAmbulance: AmbulanceEvent | null;
  emergencyRequests: EmergencyRequest[];
  ambulanceActive: EmergencyRequest[];
  requestEmergency: (id: string) => void;
  sendAmbulance: (id: string) => void;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ 
  user, patients, activeTab, appointments, activeAmbulance, 
  emergencyRequests, ambulanceActive, requestEmergency 
}) => {
  const [isFloatingChatOpen, setIsFloatingChatOpen] = useState(false);
  
  // Robust lookup: if no patient found for user, default to the first one for simulation purposes
  const patient = patients.find(p => p.id === user.id) || patients[0];
  
  if (!patient) return (
    <div className="p-20 text-center">
      <Activity size={48} className="mx-auto text-slate-200 mb-4" />
      <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No health records found in node.</p>
    </div>
  );

  const currentVitals = patient.vitals[patient.vitals.length - 1];
  const myManualRequest = emergencyRequests.find(r => r.id === user.id);
  const myAmbulanceStatus = ambulanceActive.find(r => r.id === user.id);

  // Adherence Data Simulation
  const adherencePercent = patient.adherence?.adherencePercentage || 80;
  const adherenceData = [
    { name: 'Taken', value: adherencePercent },
    { name: 'Remaining', value: 100 - adherencePercent },
  ];
  const COLORS = ['#3B82F6', '#F1F5F9'];

  const getStatusBadge = (percent: number) => {
    if (percent >= 80) return { label: 'Excellent', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' };
    if (percent >= 50) return { label: 'Moderate', color: 'bg-amber-50 text-amber-600 border-amber-100' };
    return { label: 'Poor', color: 'bg-rose-50 text-rose-600 border-rose-100' };
  };

  const statusBadge = getStatusBadge(adherencePercent);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercent = activeAmbulance ? ((600 - activeAmbulance.secondsRemaining) / 600) * 100 : 0;

  const handleSOSClick = async () => {
    if (!user) {
        alert("User identity not verified.");
        return;
    }

    try {
        // Trigger local app state (for real-time dashboard updates)
        requestEmergency(user.id);
        
        // Mock Firestore update (to simulate the requested trigger)
        console.log("🚑 Dispatching SOS signal to Firestore Node...");
        
        // UI Feedback
        alert("🚑 Emergency Ambulance Requested Successfully");
    } catch (error) {
        console.error("SOS Transmission Error:", error);
        alert("Failed to request ambulance. Protocol interrupted.");
    }
  };

  if (activeTab === 'appointments') {
    return (
      <div className="space-y-10 animate-fade-in pb-20 bg-white dark:bg-transparent">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg shadow-slate-900/20">
            <Zap size={24} />
          </div>
          <div>
            <h3 className="text-2xl font-black italic uppercase tracking-tighter text-black dark:text-white">Care Slot Booking</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Neural Schedule Allocation</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="soft-card p-10 bg-white">
              <h4 className="text-sm font-black italic uppercase tracking-widest mb-8 dark:text-white" style={{ color: '#000000' }}>Available Specialists</h4>
              <div className="space-y-4">
                 {['Dr. Niladri Sana', 'Dr. Sarah Smith', 'Dr. James White'].map((doc, idx) => (
                    <div key={idx} className="flex items-center justify-between p-5 bg-white rounded-2xl border border-[#E5E7EB] shadow-[0px_8px_20px_rgba(0,0,0,0.08)] hover:border-blue-200 transition-all cursor-pointer group">
                       <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-black italic">{doc[4]}</div>
                          <div>
                             <p className="font-black text-[#111827] italic leading-none mb-1">{doc}</p>
                             <div className="inline-block bg-[#DBEAFE] px-2 py-0.5 rounded-md">
                                <p className="text-[9px] font-black text-[#1D4ED8] uppercase tracking-widest leading-none">Cardiology Node</p>
                             </div>
                          </div>
                       </div>
                       <ChevronRight size={18} className="text-[#6B7280] group-hover:text-[#111827] transition-all" />
                    </div>
                 ))}
              </div>
           </div>
           <div className="soft-card p-10 flex flex-col items-center justify-center border-dashed border-2 border-slate-100 bg-slate-50/10">
              <ShieldCheck className="text-slate-200 mb-6" size={64} strokeWidth={1} />
              <p className="text-slate-400 font-black uppercase tracking-widest italic text-[10px] text-center max-w-[200px]">Secure encrypted slot booking active</p>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-in pb-20 bg-white dark:bg-transparent relative">
      
      {/* SECTION: My Health Dashboard (Default) */}
      {(activeTab === 'dashboard' || !activeTab) && (
        <div id="patientHealthSection" className="space-y-10 animate-fade-in">
          {/* Header Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg">
                <Activity size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-black dark:text-white italic tracking-tighter uppercase" style={{ color: '#000000' }}>Health Command</h2>
                <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">Personnel Node Monitor Active</p>
              </div>
            </div>
            
            {!myManualRequest && !myAmbulanceStatus && !activeAmbulance && (
              <div className="flex flex-col items-end">
                <button 
                  id="sosAmbulanceBtn"
                  onClick={handleSOSClick}
                  className="sos-button flex items-center gap-3 bg-[#DC2626] text-white px-10 py-5 rounded-3xl font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-rose-500/10 hover:bg-[#B91C1C] transition-all active:scale-95"
                >
                  <AlertTriangle size={18} fill="white" />
                  🚑 Emergency Ambulance
                </button>
                <p className="text-[9px] font-black text-rose-600 uppercase tracking-widest mt-2 italic mr-4">Tap to request emergency ambulance assistance</p>
              </div>
            )}

            {myManualRequest && !myAmbulanceStatus && !activeAmbulance && (
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 text-amber-600 px-10 py-5 rounded-3xl font-black uppercase tracking-[0.2em] text-[11px] flex items-center gap-3 italic">
                <div className="w-2 h-2 rounded-full bg-amber-500 animate-ping"></div>
                Dispatch Awaiting Auth
              </div>
            )}
          </div>

          {/* Ambulance Tracker */}
          {activeAmbulance && activeAmbulance.patientId === user.id && (
            <div className="animate-fade-in space-y-8">
              <div className="soft-card p-10 bg-white border-none shadow-2xl overflow-hidden relative">
                <div className="flex flex-col lg:flex-row gap-10">
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                          <Navigation size={20} />
                        </div>
                        <div>
                          <h3 className="text-lg font-black italic uppercase tracking-tighter text-slate-800">Live Asset Tracking</h3>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Real-time GPS Node: Sector A-42</p>
                        </div>
                      </div>
                    </div>
                    <div className="w-full h-[320px] bg-slate-100 rounded-[2rem] overflow-hidden shadow-inner border-4 border-slate-50 relative">
                      <iframe 
                        width="100%" 
                        height="100%" 
                        frameBorder="0" 
                        scrolling="no" 
                        src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Kolkata%20Victoria%20Memorial+(VitaSync%20Dispatch)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                        className="opacity-90 grayscale-[0.3]"
                        title="Ambulance Tracker Map"
                      ></iframe>
                    </div>
                  </div>

                  <div className="lg:w-1/3 flex flex-col justify-between">
                    <div className="space-y-8">
                      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-sm">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Time to Entry</p>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black italic text-slate-900 tracking-tighter">
                            {formatTime(activeAmbulance.secondsRemaining)}
                          </span>
                          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">est</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Analytics Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="soft-card p-8 flex items-center justify-between bg-white">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-slate-900 text-white rounded-[1.5rem] flex items-center justify-center shadow-2xl">
                  <ShieldCheck size={32} />
                </div>
                <div>
                  <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-1">AI SHIELD</p>
                  <h3 className="text-2xl font-black dark:text-white italic tracking-tighter" style={{ color: '#000000' }}>Diagnostic Risk</h3>
                </div>
              </div>
              <div className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 shadow-xl ${ (patient.aiRiskScore || 0) >= 80 ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-emerald-50 border-emerald-100 text-emerald-600'}`}>
                <p className="text-2xl font-black italic leading-none">{patient.aiRiskScore || 0}%</p>
                <p className="text-[9px] font-black uppercase tracking-widest mt-1 opacity-80">Score</p>
              </div>
            </div>

            <div className="soft-card p-8 flex items-center justify-between bg-white">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-emerald-500/20">
                  <CheckSquare size={32} />
                </div>
                <div>
                  <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest mb-1">COMPLIANCE</p>
                  <h3 className="text-2xl font-black dark:text-white italic tracking-tighter" style={{ color: '#000000' }}>Cycle Adherence</h3>
                </div>
              </div>
              <div className="text-right">
                <p className="text-emerald-600 text-5xl font-black italic tracking-tighter leading-none">
                  {adherencePercent}%
                </p>
                <p className="text-slate-400 font-black text-[10px] uppercase mt-2 tracking-widest">Target 100%</p>
              </div>
            </div>
          </div>

          {/* Vitals Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <VitalsCard label="Pulse Rate" value={Math.round(currentVitals.heartRate)} unit="BPM" icon={Heart} color="text-rose-600" status={currentVitals.heartRate > 120 || currentVitals.heartRate < 60 ? 'critical' : 'normal'} />
            <VitalsCard label="Oxygen Level" value={Math.round(currentVitals.oxygenLevel)} unit="%" icon={Droplets} color="text-blue-600" status={currentVitals.oxygenLevel < 95 ? 'warning' : 'normal'} />
            <VitalsCard label="Body Temp" value={currentVitals.temperature.toFixed(1)} unit="°F" icon={Thermometer} color="text-amber-600" status="normal" />
            <VitalsCard label="Sleep Duration" value={currentVitals.sleepHours} unit="HRS" icon={Moon} color="text-indigo-600" status="normal" />
          </div>

          {/* Telemetry Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
               <div className="soft-card p-8 h-[450px] bg-white">
                  <VitalsChart data={patient.vitals} />
               </div>
            </div>
            <div className="soft-card p-10 flex flex-col bg-white">
              <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-8">Upcoming Care Events</h3>
              <div className="space-y-4 flex-1">
                {appointments.filter(a => a.patientId === user.id).map(app => (
                  <div key={app.id} className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-[0px_8px_20px_rgba(0,0,0,0.08)] hover:border-blue-200 transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-3">
                      <p className="text-[10px] font-black text-[#1D4ED8] uppercase tracking-widest bg-[#DBEAFE] px-3 py-1 rounded-full">{app.time}</p>
                    </div>
                    <h4 className="font-black text-[#111827] text-xl italic leading-none">{app.doctorName}</h4>
                    <p className="text-[10px] text-[#6B7280] font-black uppercase tracking-widest mt-2">{app.date}</p>
                  </div>
                ))}
              </div>
              <button className="w-full bg-slate-900 text-white py-5 rounded-3xl font-black text-[11px] uppercase tracking-widest mt-8 shadow-xl active:scale-95">
                Modify Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: Medicine Adherence Tracker */}
      {activeTab === 'medicine' && (
        <div id="medicineSection" className="soft-card p-8 bg-white border-none transition-all hover:shadow-2xl animate-fade-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
             <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg shadow-blue-500/20">
                   <Pill size={24} />
                </div>
                <div>
                   <h3 className="text-2xl font-black italic uppercase tracking-tighter text-slate-800">Medicine Adherence Tracker</h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Neural Regimen Management</p>
                </div>
             </div>
             <button 
               onClick={() => (window as any).resetAdherenceDaily?.()}
               className="flex items-center gap-2 bg-slate-50 text-slate-500 hover:bg-slate-900 hover:text-white px-5 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all active:scale-95 border border-slate-100"
             >
                <RotateCcw size={14} /> Reset Tracker
             </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
               <div className="overflow-x-auto">
                  <table id="medicineTable" className="w-full text-left">
                    <thead>
                      <tr className="border-b border-slate-100">
                        <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Medicine Name</th>
                        <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Dosage</th>
                        <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Frequency</th>
                        <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">Status</th>
                        <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                    </tbody>
                  </table>
               </div>
            </div>

            <div className="flex flex-col items-center justify-center p-8 bg-slate-50/50 rounded-[2.5rem] border border-slate-100 shadow-inner">
               <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Daily Compliance Summary</h4>
               
               <div id="adherenceProgress" className="relative w-48 h-48 flex items-center justify-center">
                  <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                        <Pie
                          data={adherenceData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                          startAngle={90}
                          endAngle={-270}
                          stroke="none"
                        >
                          {adherenceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                     </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                     <p id="adherencePercentage" className="text-3xl font-black italic text-slate-800 tracking-tighter leading-none">{adherencePercent}%</p>
                     <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Completed</p>
                  </div>
               </div>

               <div className="mt-8 text-center space-y-2">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Health Index</p>
                  <div id="adherenceStatus" className={`px-8 py-2.5 rounded-2xl border text-[11px] font-black uppercase tracking-widest italic shadow-sm ${statusBadge.color}`}>
                     {statusBadge.label} Protocol
                  </div>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* SECTION: AI Doctor Assistant Full Page */}
      {activeTab === 'ai-assistant' && (
        <div id="aiAssistantSection" className="soft-card p-8 bg-white border-none transition-all hover:shadow-2xl animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
             <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-lg shadow-slate-900/20">
                   <Bot size={24} />
                </div>
                <div>
                   <h3 className="text-2xl font-black italic uppercase tracking-tighter text-slate-800">AI Doctor Assistant</h3>
                   <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Ask about your health, vitals, or symptoms</p>
                </div>
             </div>
             <div className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-2 rounded-full border border-blue-100">
                <div className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-pulse"></div>
                <span className="text-[9px] font-black uppercase tracking-widest italic">AI Assistant Active</span>
             </div>
          </div>

          <div className="flex flex-col h-[600px] bg-slate-50/50 rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-inner">
             <div id="aiChatBox" className="flex-1 p-8 overflow-y-auto space-y-6 custom-scrollbar">
                <div className="flex items-start gap-4 animate-fade-in">
                   <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <Bot size={20} />
                   </div>
                   <div className="bg-white p-5 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm max-w-[80%]">
                      <p className="text-sm font-medium text-slate-700 leading-relaxed italic">
                        Hello {user.name.split(' ')[0]}, I'm your AI health companion. Based on your latest telemetry (HR: {currentVitals.heartRate} BPM, O2: {currentVitals.oxygenLevel}%), everything seems within parameters. How can I help you today?
                      </p>
                      <p className="text-[8px] font-black text-slate-400 uppercase mt-3 tracking-widest">AI &bull; Just Now</p>
                   </div>
                </div>
             </div>

             <div className="p-6 bg-white border-t border-slate-100">
                <div className="flex items-center gap-4">
                   <div className="flex-1 relative">
                      <input 
                        id="aiInput"
                        type="text" 
                        placeholder="Describe your symptoms or ask a medical question..." 
                        className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 italic placeholder:text-slate-300 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                      />
                      <MessageSquare size={20} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                   </div>
                   <button 
                     id="aiSendBtn"
                     className="bg-slate-900 text-white p-5 rounded-3xl shadow-xl hover:bg-slate-800 transition-all active:scale-90 flex items-center justify-center group"
                   >
                      <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </button>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* FLOATING AI DOCTOR ASSISTANT WIDGET */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4 pointer-events-none">
        {/* Floating Chat Panel */}
        <div 
          className={`w-[320px] h-[450px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden transition-all duration-300 ease-in-out pointer-events-auto origin-bottom-right ${
            isFloatingChatOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-75 opacity-0 translate-y-10 pointer-events-none'
          }`}
          style={{ boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}
        >
          {/* Panel Header */}
          <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white/20 rounded-xl">
                <Bot size={18} />
              </div>
              <div>
                <h4 className="text-[11px] font-black uppercase tracking-widest leading-none">AI Doctor Assistant</h4>
                <p className="text-[8px] font-black text-blue-400 uppercase tracking-widest mt-1">Active Hub Node</p>
              </div>
            </div>
            <button 
              onClick={() => setIsFloatingChatOpen(false)}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Panel Chat Area */}
          <div id="floatingAiChatBox" className="flex-1 p-5 overflow-y-auto space-y-4 custom-scrollbar bg-slate-50/30">
            <div className="flex items-start gap-3 animate-fade-in">
              <div className="w-8 h-8 bg-slate-900 text-white rounded-lg flex items-center justify-center flex-shrink-0 shadow-md">
                <Bot size={14} />
              </div>
              <div className="bg-white p-4 rounded-xl rounded-tl-none border border-slate-100 shadow-sm">
                <p className="text-xs font-medium text-slate-700 leading-relaxed italic">
                  Hello! How can I assist with your health telemetry today?
                </p>
              </div>
            </div>
          </div>

          {/* Panel Input Area */}
          <div className="p-4 bg-white border-t border-slate-100">
            <div className="flex items-center gap-2">
              <input 
                id="floatingAiInput"
                type="text" 
                placeholder="Ask a health question..." 
                className="flex-1 px-4 py-3 bg-slate-50 border-none rounded-2xl font-bold text-[10px] text-slate-900 italic placeholder:text-slate-300 outline-none focus:bg-white focus:ring-2 focus:ring-blue-100 transition-all"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    // Script.js logic handles the interaction if we hook the ID
                    (window as any).handleAiAssistantSendMessage?.('floating');
                  }
                }}
              />
              <button 
                id="floatingAiSendBtn"
                className="bg-slate-900 text-white p-3 rounded-2xl shadow-lg hover:bg-slate-800 transition-all active:scale-90 flex items-center justify-center"
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Floating Action Button */}
        <button 
          id="aiFloatingBtn"
          onClick={() => setIsFloatingChatOpen(!isFloatingChatOpen)}
          className={`w-[60px] h-[60px] gradient-blue text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-90 pointer-events-auto relative overflow-hidden group ${
            isFloatingChatOpen ? 'rotate-90' : 'rotate-0'
          }`}
          style={{ boxShadow: '0 10px 25px rgba(59, 130, 246, 0.4)' }}
        >
          <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          {isFloatingChatOpen ? <X size={28} /> : <Bot size={28} />}
        </button>
      </div>
    </div>
  );
};

export default PatientDashboard;