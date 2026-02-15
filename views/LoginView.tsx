import React, { useState } from 'react';
import { Zap, ShieldCheck, Mail, Lock } from 'lucide-react';
import { User as UserType, UserRole } from '../types';

interface LoginViewProps {
  onLogin: (user: UserType) => void;
  onNavigateToRegister: () => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, onNavigateToRegister }) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate real Firebase authentication flow
    // Default roles mapped to emails as requested
    if (identifier && password) {
      let role = UserRole.PATIENT;
      let name = "Hrishik Nandi";
      
      if (identifier.includes('admin')) { role = UserRole.ADMIN; name = "Vikram Singh"; }
      else if (identifier.includes('doctor')) { role = UserRole.DOCTOR; name = "Dr. Niladri Sana"; }
      else if (identifier.includes('nurse')) { role = UserRole.NURSE; name = "Nurse Meera"; }
      else if (identifier.includes('staff')) { role = UserRole.STAFF; name = "Rahul Kumar"; }

      onLogin({
        id: `uid-${identifier.split('@')[0]}`,
        name: name,
        email: identifier,
        role: role,
        status: 'ACTIVE'
      });
    } else {
      setError('Identity node verification failed. Please enter credentials.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-md w-full animate-fade-in">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-slate-900 rounded-[2rem] text-white shadow-2xl mb-8">
            <Zap size={40} fill="white" strokeWidth={3} />
          </div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter italic uppercase">VitaSync</h2>
          <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mt-3">Identity Verification Terminal</p>
        </div>

        <div className="soft-card p-12 bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Node</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors">
                  <Mail size={18} />
                </div>
                <input
                  type="email"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-900 transition-all outline-none font-bold text-slate-900 italic placeholder:text-slate-200"
                  placeholder="e.g. admin@gmail.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Secure Password</label>
              <div className="relative group">
                <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-slate-900 transition-colors">
                  <Lock size={18} />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-14 pr-6 py-5 bg-slate-50 border-none rounded-2xl focus:bg-white focus:ring-2 focus:ring-slate-900 transition-all outline-none font-bold text-slate-900 italic placeholder:text-slate-200"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <p className="text-[11px] font-black text-rose-600 bg-rose-50 p-5 rounded-2xl border border-rose-100 uppercase tracking-widest italic">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 text-white py-5.5 rounded-3xl font-black text-[13px] uppercase tracking-[0.2em] shadow-2xl active:scale-[0.98] transition-all hover:bg-slate-800"
            >
              Sync Node Access
            </button>
            
            <div className="text-center pt-4">
               <button 
                  type="button"
                  onClick={onNavigateToRegister}
                  className="text-[10px] font-black text-blue-600 hover:text-blue-800 uppercase tracking-widest transition-colors"
                >
                 Don't have an account? Create Node
               </button>
            </div>
            
            <div className="text-center pt-2">
               <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">
                 Protected by Neural Encryption Shield
               </p>
            </div>
          </form>
        </div>
        
        <div className="mt-12 flex items-center justify-center gap-3 text-slate-300">
           <ShieldCheck size={16} />
           <p className="text-[10px] font-black uppercase tracking-widest italic">
             Authorized Personnel Only &bull; v2.6.0
           </p>
        </div>
      </div>
    </div>
  );
};

export default LoginView;