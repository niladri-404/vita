import React, { useState, useEffect } from 'react';
import { User, UserRole, PatientRecord, Alert, Vitals, Medicine, Appointment, AmbulanceEvent } from './types';
import { INITIAL_PATIENTS, INITIAL_ALERTS, INITIAL_MEDICINES, INITIAL_APPOINTMENTS } from './store';
import { calculateRiskScore } from './enhancementService';
import Sidebar from './components/Sidebar';
import LoginView from './views/LoginView';
import RegisterView from './views/RegisterView';
import AdminDashboard from './views/AdminDashboard';
import DoctorDashboard from './views/DoctorDashboard';
import PatientDashboard from './views/PatientDashboard';
import NurseDashboard from './views/NurseDashboard';
import StaffDashboard from './views/StaffDashboard';
import { Bell, Menu, Sun, Moon, X, ShieldAlert } from 'lucide-react';

// SECURE FIRESTORE WRAPPER (SIMULATED FOR THIS ENVIRONMENT)
const firestoreAuth = {
  fetchUserRole: async (uid: string, email: string) => {
    const key = `vitasync_secure_user_${uid}`;
    let stored = localStorage.getItem(key);
    
    if (!stored) {
      // Identity fallback for initial login of predefined accounts
      let role = UserRole.PATIENT;
      if (email.includes('admin')) role = UserRole.ADMIN;
      else if (email.includes('doctor')) role = UserRole.DOCTOR;
      else if (email.includes('nurse')) role = UserRole.NURSE;
      else if (email.includes('staff')) role = UserRole.STAFF;

      const newUser = { uid, email, role, hospital: 'Kolkata' };
      localStorage.setItem(key, JSON.stringify(newUser));
      return role;
    }
    
    return JSON.parse(stored).role as UserRole;
  },
  createUserDoc: async (uid: string, name: string, email: string) => {
    const key = `vitasync_secure_user_${uid}`;
    // Default role is ALWAYS patient for new registrations
    const newUser = { 
      uid, 
      name, 
      email, 
      role: UserRole.PATIENT, 
      hospital: 'Kolkata',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(key, JSON.stringify(newUser));
    return newUser;
  }
};

export interface EmergencyRequest {
  id: string;
  name: string;
  riskScore: number;
  status: string;
}

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeRole, setActiveRole] = useState<UserRole | null>(null);
  const [currentView, setCurrentView] = useState<'login' | 'register' | 'dashboard'>('login');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [patients, setPatients] = useState<PatientRecord[]>(INITIAL_PATIENTS);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [emergencyRequests, setEmergencyRequests] = useState<EmergencyRequest[]>([]);
  const [ambulanceActive, setAmbulanceActive] = useState<EmergencyRequest[]>([]);
  const [activeAmbulance, setActiveAmbulance] = useState<AmbulanceEvent | null>(null);
  const [showAmbulanceUI, setShowAmbulanceUI] = useState(false);
  
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('vitasync-theme');
    return (saved as 'light' | 'dark') || 'light';
  });

  useEffect(() => {
    const handleExternalToggle = (e: any) => {
        setTheme(e.detail.theme);
    };
    window.addEventListener('vitasync-theme-toggle', handleExternalToggle);
    return () => window.removeEventListener('vitasync-theme-toggle', handleExternalToggle);
  }, []);

  const requestEmergency = (patientId: string) => {
    const patient = patients.find(p => p.id === patientId);
    if (!patient) return;
    const newRequest: EmergencyRequest = {
      id: patient.id,
      name: patient.name,
      riskScore: patient.aiRiskScore || 85,
      status: "Emergency Requested"
    };
    setEmergencyRequests(prev => [...prev, newRequest]);
  };

  const sendAmbulance = (patientId: string) => {
    const request = emergencyRequests.find(r => r.id === patientId);
    if (!request) return;
    const updatedRequest = { ...request, status: "Ambulance Dispatched" };
    setEmergencyRequests(prev => prev.filter(r => r.id !== patientId));
    setAmbulanceActive(prev => [...prev, updatedRequest]);
    if (patientId === currentUser?.id || activeRole === UserRole.ADMIN) {
      setActiveAmbulance({
        id: 'amb-' + Date.now(),
        patientId: patientId,
        patientName: request.name,
        timestamp: new Date().toISOString(),
        secondsRemaining: 600,
        status: 'DISPATCHED'
      });
      setShowAmbulanceUI(true);
    }
  };

  useEffect(() => {
    if (!activeAmbulance) return;
    
    const interval = setInterval(() => {
      setActiveAmbulance(prev => {
        if (!prev || prev.secondsRemaining <= 0) {
          clearInterval(interval);
          return prev ? { ...prev, secondsRemaining: 0, status: 'ARRIVED' } : null;
        }

        const nextSeconds = prev.secondsRemaining - 1;
        let nextStatus = prev.status;

        if (nextSeconds > 540) nextStatus = 'DISPATCHED';
        else if (nextSeconds > 350) nextStatus = 'REACHING_LOCATION';
        else if (nextSeconds > 300) nextStatus = 'PATIENT_PICKED_UP';
        else if (nextSeconds > 50) nextStatus = 'REACHING_HOSPITAL';
        else nextStatus = 'ARRIVED';

        return {
          ...prev,
          secondsRemaining: nextSeconds,
          status: nextStatus
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeAmbulance?.id]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPatients(prevPatients => prevPatients.map(patient => {
        const lastVitals = patient.vitals[patient.vitals.length - 1];
        const newVitals: Vitals = {
          heartRate: Math.max(60, Math.min(150, lastVitals.heartRate + (Math.random() * 6 - 3))),
          oxygenLevel: Math.max(88, Math.min(100, lastVitals.oxygenLevel + (Math.random() * 2 - 1))),
          temperature: 98.6 + (Math.random() * 0.6 - 0.3),
          sleepHours: lastVitals.sleepHours,
          timestamp: new Date().toISOString()
        };
        const aiRiskScore = calculateRiskScore(newVitals);
        return {
          ...patient,
          vitals: [...patient.vitals, newVitals].slice(-50),
          aiRiskScore,
        };
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, [currentUser]);

  const handleLogin = async (user: User) => { 
    // Secure identity-bound access control: Fetch role ONLY from Firestore source of truth
    const fetchedRole = await firestoreAuth.fetchUserRole(user.id, user.email);
    
    setCurrentUser(user); 
    setActiveRole(fetchedRole); 
    setCurrentView('dashboard');
    setActiveTab('dashboard');
  };

  const handleRegister = async (name: string, email: string, uid: string) => {
    // 1. Create Firestore document with default 'patient' role
    const newUserDoc = await firestoreAuth.createUserDoc(uid, name, email);
    
    // 2. Set current state
    setCurrentUser({
      id: uid,
      name: name,
      email: email,
      role: UserRole.PATIENT,
      status: 'ACTIVE'
    });
    setActiveRole(UserRole.PATIENT);
    setCurrentView('dashboard');
    setActiveTab('dashboard');
  };
  
  const handleLogout = () => { 
    setCurrentUser(null); 
    setActiveRole(null);
    setCurrentView('login');
    setIsSidebarOpen(false); 
  };
  
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const renderDashboard = () => {
    if (currentView === 'login') return <LoginView onLogin={handleLogin} onNavigateToRegister={() => setCurrentView('register')} />;
    if (currentView === 'register') return <RegisterView onRegister={handleRegister} onNavigateToLogin={() => setCurrentView('login')} />;
    if (!currentUser || !activeRole) return <LoginView onLogin={handleLogin} onNavigateToRegister={() => setCurrentView('register')} />;
    
    const commonProps = { 
      user: currentUser, patients, alerts, medicines, appointments, 
      setPatients, setAlerts, setMedicines, setAppointments,
      activeAmbulance: showAmbulanceUI ? activeAmbulance : null,
      emergencyRequests, ambulanceActive, requestEmergency, sendAmbulance
    };

    return (
      <div className="animate-fade-in" key={activeRole}>
        <div id="adminDashboardSection" className={`section ${activeRole === UserRole.ADMIN ? 'active' : ''}`}>
          {activeRole === UserRole.ADMIN && <AdminDashboard {...commonProps} activeTab={activeTab} />}
        </div>
        <div id="doctorDashboardSection" className={`section ${activeRole === UserRole.DOCTOR ? 'active' : ''}`}>
          {activeRole === UserRole.DOCTOR && <DoctorDashboard {...commonProps} activeTab={activeTab} />}
        </div>
        <div id="patientDashboardSection" className={`section ${activeRole === UserRole.PATIENT ? 'active' : ''}`}>
          {activeRole === UserRole.PATIENT && <PatientDashboard {...commonProps} activeTab={activeTab} />}
        </div>
        <div id="nurseDashboardSection" className={`section ${activeRole === UserRole.NURSE ? 'active' : ''}`}>
          {activeRole === UserRole.NURSE && <NurseDashboard {...commonProps} activeTab={activeTab} />}
        </div>
        <div id="staffDashboardSection" className={`section ${activeRole === UserRole.STAFF ? 'active' : ''}`}>
          {activeRole === UserRole.STAFF && <StaffDashboard {...commonProps} activeTab={activeTab} />}
        </div>

        {/* Access Denied Shield */}
        {![UserRole.ADMIN, UserRole.DOCTOR, UserRole.NURSE, UserRole.PATIENT, UserRole.STAFF].includes(activeRole) && (
          <div className="flex flex-col items-center justify-center p-20 text-center animate-fade-in">
            <ShieldAlert size={64} className="text-rose-500 mb-6" />
            <h3 className="text-2xl font-black uppercase italic tracking-tighter text-slate-800">Invalid Profile</h3>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Identity node corruption detected: Access Revoked</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex transition-colors duration-300 relative">
      {currentUser && activeRole && currentView === 'dashboard' && (
        <>
          <div 
            id="sidebarOverlay" 
            className={`${isSidebarOpen ? 'active' : ''}`}
            onClick={() => setIsSidebarOpen(false)}
          />
          <div className={`sidebar-wrapper ${isSidebarOpen ? 'active' : ''}`}>
            <Sidebar 
              role={activeRole} 
              activeTab={activeTab} 
              setActiveTab={(tab) => { setActiveTab(tab); setIsSidebarOpen(false); }} 
              onLogout={handleLogout} 
            />
          </div>
        </>
      )}

      <main className="flex-1 overflow-y-auto custom-scrollbar">
        {currentUser && activeRole && currentView === 'dashboard' && (
          <header className="flex items-center justify-between p-6 lg:px-8 bg-white sticky top-0 z-30 backdrop-blur-md border-b border-slate-100">
            <div className="flex items-center gap-6">
              <button 
                id="mobileMenuToggle"
                onClick={toggleSidebar} 
                className="p-2.5 bg-white rounded-xl shadow-sm border border-slate-200 text-slate-600 transition-all active:scale-90"
              >
                {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <div>
                <h1 className="text-xl font-semibold text-[#1E293B] tracking-tight">
                  Hello, {currentUser.name.split(' ')[0]}
                </h1>
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-widest mt-0.5">Personnel Authenticated</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                id="themeToggleBtn" 
                className="flex items-center justify-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 text-slate-500 rounded-full shadow-md hover:shadow-lg transition-all border border-slate-200 dark:border-slate-700 active:scale-95"
              >
                {theme === 'light' ? (
                    <><Moon size={18} /> <span className="text-[10px] font-bold uppercase tracking-wider">Dark</span></>
                ) : (
                    <><Sun size={18} /> <span className="text-[10px] font-bold uppercase tracking-wider">Light</span></>
                )}
              </button>
              
              <button className="relative p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
                <Bell size={20} />
                <div className="absolute top-3 right-3 w-1.5 h-1.5 bg-[#EF4444] rounded-full"></div>
              </button>
              
              <div className="flex items-center gap-3 pl-4 border-l border-slate-100">
                <div className="hidden sm:block text-right">
                  <p className="text-xs font-bold text-[#1E293B]">{currentUser.name}</p>
                  <p className="text-[10px] text-[#3B82F6] font-medium uppercase tracking-wider">{activeRole}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-[#3B82F6] font-bold text-xs shadow-inner">
                  {currentUser.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
            </div>
          </header>
        )}
        <div className={currentView === 'dashboard' ? 'max-w-7xl mx-auto p-6 lg:p-8' : ''}>
          {renderDashboard()}
        </div>
      </main>
    </div>
  );
};

export default App;